import{r as f,R as e}from"./iframe-VOe1nMuu.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-EHWs43I_.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CUoPRfsy.js";import{C as k}from"./ComposedChart-DH06G7HR.js";import{X as K}from"./XAxis-D5hOizDw.js";import{L as v}from"./Legend-CQGwmqdy.js";import{B as a}from"./Bar-BT9jEx4S.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fx7I8pib.js";import"./get-DkFe6FfX.js";import"./Label-nPmSgcp8.js";import"./Text-DQaELCIa.js";import"./ZIndexLayer-oHnQVygP.js";import"./index-Dy6eY2V4.js";import"./index-BPjLXwh6.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-vONKvU83.js";import"./redux-toolkit.esm-BHZwr-qF.js";import"./axisSelectors-CTNMWpEd.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Vjetyfr4.js";import"./tags-1ets24TJ.js";import"./Layer-159wcAB1.js";import"./types-DfmHYHpB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DlJXnHEo.js";import"./index-BSKXG_dp.js";import"./index-BfoO6L3h.js";import"./RechartsWrapper-BKcG05ZG.js";import"./index-mJv4s4Jo.js";import"./fillDefinitions-Y2CF4siJ.js";import"./CartesianChart-c2lxqIlL.js";import"./chartDataContext-DVK_3D31.js";import"./CategoricalChart-Bb7jSQuF.js";import"./Symbols-e4s0_Hp4.js";import"./symbol-DsaT1ahi.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-w0cQEc8b.js";import"./Rectangle-DT3qHF5Z.js";import"./useAnimationId-CmuIejdS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJH9ZYyS.js";import"./tooltipContext-2PffZybI.js";import"./ErrorBarContext-BLyKgRUv.js";import"./activeStyles-Ddjk8B3W.js";import"./SetGraphicalItem-CbpjkWJ-.js";import"./getZIndexFromUnknown-BgwK58b-.js";import"./useEffectiveDataKey-CU62c4qm.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
