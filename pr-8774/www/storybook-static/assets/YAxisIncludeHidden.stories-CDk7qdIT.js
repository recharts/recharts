import{r as f,R as e}from"./iframe-B0vB2GFr.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D4Y-01BW.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-8LVCbFld.js";import{C as k}from"./ComposedChart-BgWQqNRF.js";import{X as K}from"./XAxis-BaF5Yvee.js";import{L as v}from"./Legend-BM7VHsQ9.js";import{B as a}from"./Bar-DCSIXXPy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVy6H5Mt.js";import"./get-DkFe6FfX.js";import"./Label-Y7ntQSZI.js";import"./Text-BJPWTulq.js";import"./ZIndexLayer-Dwo66ks6.js";import"./index-BpTV6Z6e.js";import"./index-B-gE_MHi.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-xYgq6_b8.js";import"./redux-toolkit.esm-C4TS4EUA.js";import"./axisSelectors-Bx73eD81.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-D_P_kF_d.js";import"./tags-1ets24TJ.js";import"./Layer-EI-c3BN7.js";import"./types-f5CHZZse.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B1acdyka.js";import"./index-CCAJ90hN.js";import"./index-C-hg7tso.js";import"./RechartsWrapper-D1pwYSxC.js";import"./index-CS3JiSPA.js";import"./fillDefinitions-DFB8gCl-.js";import"./CartesianChart-C7lOCfkD.js";import"./chartDataContext-DMfgXr4D.js";import"./CategoricalChart-C8vDCul_.js";import"./Symbols-BxpefH4i.js";import"./symbol-BaVgvfVY.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-ArRJ0hqR.js";import"./Rectangle-C27-dppe.js";import"./useAnimationId-CDFZrKwl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-I0cOe8uZ.js";import"./tooltipContext-Dd2ZFSq4.js";import"./ErrorBarContext-CLtQNq9r.js";import"./activeStyles-CZHp5ANF.js";import"./SetGraphicalItem-Ctw_26P0.js";import"./getZIndexFromUnknown-CEb4qcy-.js";import"./useEffectiveDataKey-CZ60B-aK.js";import"./zoomAnimationRegistry-D8HdMfk2.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
