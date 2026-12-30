import{r as f,R as e}from"./iframe-auXR4YzP.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-2ZRuqLrn.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CHAetBia.js";import{C as k}from"./ComposedChart-CGPKOiBV.js";import{X as K}from"./XAxis-C0HqGmYN.js";import{L as v}from"./Legend-BtFjTq2B.js";import{B as a}from"./Bar-CVYs9ZE-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-6COrQjaM.js";import"./get-DkFe6FfX.js";import"./Label-NAkkogpG.js";import"./Text-D8RkAfdg.js";import"./ZIndexLayer-OUQx5bkT.js";import"./index-VPSClfb1.js";import"./index-CFmQqpNa.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-M-h5nENo.js";import"./redux-toolkit.esm-v3gkT-v4.js";import"./zoomAnimationRegistry-I5vOce1y.js";import"./renderedTicksSlice-BmRLP5w0.js";import"./index-W6F4OKnk.js";import"./index-CeEPVDC9.js";import"./axisSelectors-CcYUX65p.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CWwETadd.js";import"./tags-1ets24TJ.js";import"./Layer-D7bWOPhD.js";import"./types-QICOF_m5.js";import"./getTicks-92KtG4Hg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-D39kkzLW.js";import"./index-CK0Ht6o1.js";import"./fillDefinitions-DAMZGpSb.js";import"./CartesianChart-CdF_ywGg.js";import"./chartDataContext-DylaOL_l.js";import"./CategoricalChart-C2-e91Ap.js";import"./Symbols-BHgDqPeY.js";import"./symbol-Cm3VUJbW.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-qHQFC4qn.js";import"./Rectangle-D19od265.js";import"./useAnimationId-BNGtkx4Y.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-ZRfVLTjB.js";import"./tooltipContext-D_1UIEZK.js";import"./ErrorBarContext-DRl_SsMP.js";import"./activeRowSelectors-BVB7Zsa4.js";import"./activeStyles-DXHG9YjK.js";import"./SetGraphicalItem-DTBpBcEU.js";import"./getZIndexFromUnknown-CqOIfW05.js";import"./useEffectiveDataKey-BRLSm5u_.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
