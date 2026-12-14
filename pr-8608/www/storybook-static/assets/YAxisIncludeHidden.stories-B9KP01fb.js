import{r as f,R as e}from"./iframe-beYmAKVB.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BQnnr9VP.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DWZJGoYD.js";import{C as k}from"./ComposedChart-DwyEU4N7.js";import{X as K}from"./XAxis-LNAGASCQ.js";import{L as v}from"./Legend-C8t2Nasn.js";import{B as a}from"./Bar-DD5asabc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ckr_OiI_.js";import"./get-DkFe6FfX.js";import"./Label-yOCy1oGJ.js";import"./Text-oLtMopmd.js";import"./ZIndexLayer-rDT9BLxy.js";import"./index-DQRa0Pm9.js";import"./index-9gm3ekDv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dh5V9DUQ.js";import"./redux-toolkit.esm-Dg3H_zvd.js";import"./axisSelectors-BqA0wG_j.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-XSvikrxb.js";import"./tags-1ets24TJ.js";import"./Layer-D0v9KyCV.js";import"./types-mog1rw8M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C5ZCQr63.js";import"./index-BX8BS_Ks.js";import"./index-52P0W9nk.js";import"./RechartsWrapper-BeGUQGqw.js";import"./index-o0g-BDEH.js";import"./fillDefinitions-CLllpUjY.js";import"./CartesianChart-DYlnZ2u0.js";import"./chartDataContext-BMZLJnb2.js";import"./CategoricalChart-BqHwAD4v.js";import"./Symbols-CaVUkoWc.js";import"./symbol-BB771C5H.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DduirTVo.js";import"./Rectangle-4WLlqrhH.js";import"./useAnimationId-MHZfR9lR.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DppmQHeY.js";import"./tooltipContext-DN_1gTWp.js";import"./ErrorBarContext-ByY8Q3XN.js";import"./activeStyles-D5UiDrLI.js";import"./SetGraphicalItem-D8YlIZgn.js";import"./getZIndexFromUnknown-DY-N93at.js";import"./useEffectiveDataKey-BVeLpo_A.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
