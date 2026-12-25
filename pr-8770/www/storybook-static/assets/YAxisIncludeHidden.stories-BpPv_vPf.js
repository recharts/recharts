import{r as f,R as e}from"./iframe-E51vbfP9.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CNcIkmsw.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-SFaT65ei.js";import{C as k}from"./ComposedChart-Clai3bRp.js";import{X as K}from"./XAxis-DbWRhFAp.js";import{L as v}from"./Legend-BSp7b4nX.js";import{B as a}from"./Bar-ChSZV881.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQxkV0sb.js";import"./get-DkFe6FfX.js";import"./Label-BIxT4xW_.js";import"./Text-DpteAe9c.js";import"./ZIndexLayer-sMKCwdrO.js";import"./index-BrPAAOPQ.js";import"./index-DM_APMEu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D6LkvJTn.js";import"./redux-toolkit.esm-CO9VV7At.js";import"./axisSelectors-yQwLODTD.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bs791PAo.js";import"./tags-1ets24TJ.js";import"./Layer-BCO5JkR1.js";import"./types-yVMC-jHe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D4ahpKKQ.js";import"./index-zgrNKHyc.js";import"./index-Cu9yjZyk.js";import"./RechartsWrapper-D99ax1dw.js";import"./index-B2pcP4T0.js";import"./fillDefinitions-CiJR3PP1.js";import"./CartesianChart-TTkFGTNs.js";import"./chartDataContext-C66o1TCB.js";import"./CategoricalChart-DEXy6CGJ.js";import"./Symbols-CS__4un9.js";import"./symbol-19PweQod.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DFDKGMyT.js";import"./Rectangle-DC4lgSC_.js";import"./useAnimationId-DRu2elF0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BAydyLRw.js";import"./tooltipContext-CWffNc-W.js";import"./ErrorBarContext-J3HgA2Gj.js";import"./activeStyles-7gEmYaeG.js";import"./SetGraphicalItem-CYf63JyF.js";import"./getZIndexFromUnknown-BAX_Reh-.js";import"./useEffectiveDataKey-DwaQ7jR4.js";const Ee={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},be=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,be as __namedExportsOrder,Ee as default};
