import{r as f,R as e}from"./iframe-DY8fbp2p.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BDw0UiMt.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CHr80L-O.js";import{C as k}from"./ComposedChart-BuxMX021.js";import{X as K}from"./XAxis-D2_r9PW1.js";import{L as v}from"./Legend-B0b9-OF4.js";import{B as a}from"./Bar-BdPtDRFr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B4imLoeP.js";import"./get-DkFe6FfX.js";import"./Label-Bvf4uzog.js";import"./Text-D8iXiSaA.js";import"./ZIndexLayer-BJL6Zq96.js";import"./index-DrchQ3Ny.js";import"./index-BRw1wiJR.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CD191nBs.js";import"./redux-toolkit.esm-jQWXNEll.js";import"./zoomAnimationRegistry-4vcW5GDL.js";import"./renderedTicksSlice-DJsKl0vq.js";import"./index-B0PfQ5ya.js";import"./index-B4lwobCe.js";import"./axisSelectors-CccJIVkF.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DyyeKNrF.js";import"./tags-1ets24TJ.js";import"./Layer-CAatq6FV.js";import"./types-DVDMjIIY.js";import"./getTicks-CDKheLE7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-Lok6rbgj.js";import"./index-BFSlP9mQ.js";import"./fillDefinitions-B9ovOBWo.js";import"./CartesianChart-DVXcnvQw.js";import"./chartDataContext-Cs8YbyjY.js";import"./CategoricalChart-g0Lqq3jv.js";import"./Symbols-BUDBuxAH.js";import"./symbol-pD_qpC3d.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CP6MVNAk.js";import"./Rectangle-D5QkrNzV.js";import"./useAnimationId-BoOnU-aw.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BuHVAYpD.js";import"./tooltipContext-VN1NmqXn.js";import"./ErrorBarContext-DgOOTSXt.js";import"./activeRowSelectors-B9EKfr0R.js";import"./activeStyles-D0Trzsa_.js";import"./SetGraphicalItem-CtG_j8Lq.js";import"./getZIndexFromUnknown-yxG7unGy.js";import"./useEffectiveDataKey-BRNQHpBa.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
