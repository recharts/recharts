import{r as f,R as e}from"./iframe-CZw24FHI.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Bdm2MZFd.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-XrH-dXno.js";import{C as k}from"./ComposedChart-CH9gJTCa.js";import{X as K}from"./XAxis-6qoDNZOt.js";import{L as v}from"./Legend-BKdy1Wwq.js";import{B as a}from"./Bar-D0tln2ks.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DBaByzMn.js";import"./get-DkFe6FfX.js";import"./Label-DkgoR_VZ.js";import"./Text-C7yl8wxw.js";import"./ZIndexLayer-DdXFDX3M.js";import"./index-Ue7oBKAk.js";import"./index-B-NX6mDl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cj_VvEw-.js";import"./redux-toolkit.esm-BfB1iGZR.js";import"./axisSelectors-CvXWEn0M.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-itjzTfDX.js";import"./tags-1ets24TJ.js";import"./Layer-YJyryjEz.js";import"./types-QLboTdYP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BH6NXx1k.js";import"./index-BmjiEoSP.js";import"./index-C7YNfX2A.js";import"./RechartsWrapper-BrsU9Twb.js";import"./index-BsfRgsS_.js";import"./fillDefinitions-BOli4YNQ.js";import"./CartesianChart-DQdrpOiH.js";import"./chartDataContext-BntEDVTD.js";import"./CategoricalChart-r7zqt1rl.js";import"./Symbols-C4EGKqpQ.js";import"./symbol-kB3GLO4y.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cm9mnguI.js";import"./Rectangle-BHFsA3g9.js";import"./useAnimationId-Dne7x5-N.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPSFQnvL.js";import"./tooltipContext-Cy5rjBiO.js";import"./ErrorBarContext-CPUMO87I.js";import"./activeStyles-VtPW1Sgf.js";import"./SetGraphicalItem-Ca5nEhTB.js";import"./getZIndexFromUnknown-D4g52T6v.js";import"./useEffectiveDataKey-C2bRTWZY.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
