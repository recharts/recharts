import{r as f,R as e}from"./iframe-BDUySw3l.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-7KxFopYN.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C_7lh4Wg.js";import{C as k}from"./ComposedChart-jxQq1ouO.js";import{X as K}from"./XAxis-CX-QUZ7Y.js";import{L as v}from"./Legend-Cs5ZSzo0.js";import{B as a}from"./Bar-Bz0dc78L.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-0ixHxf-H.js";import"./get-CjriyByo.js";import"./Label-Cewph50D.js";import"./Text-COP-V1xI.js";import"./ZIndexLayer-C9j5wzfP.js";import"./index-C3A0Hel3.js";import"./index-Bicijyr7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DPMdXmRJ.js";import"./redux-toolkit.esm-Cuc3oFEO.js";import"./axisSelectors-CZ3mCvOT.js";import"./diverging-BjeBO0kv.js";import"./CartesianAxis-CVT2cKtG.js";import"./Layer-DX0__FGy.js";import"./types-BcKpTTNY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbsvDVCB.js";import"./index-TfJUFk4G.js";import"./index-CdtIHqi9.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BKr-0e-0.js";import"./index-CZ831hkK.js";import"./fillDefinitions-DlgJFpTY.js";import"./CartesianChart-B_S3e74e.js";import"./chartDataContext-Ce1u7xqP.js";import"./CategoricalChart-Kvl-3GNt.js";import"./Symbols-DzSUr-xx.js";import"./symbol-CUcg_d0w.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BjERMMpr.js";import"./uniqBy-BLl_JSKT.js";import"./iteratee-D0sXUiy3.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Bn22RWUr.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cy8oPiiH.js";import"./useAnimationId-CowmPo_3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CYOwct-O.js";import"./tooltipContext-jYgTKTdK.js";import"./ErrorBarContext-BdXZMntr.js";import"./activeStyles-BBA4_076.js";import"./SetGraphicalItem-Dg2cDIj_.js";import"./getZIndexFromUnknown-BhpszYd-.js";import"./useEffectiveDataKey-BAm2IhW-.js";import"./useZoomAwareAnimation-BTL3x1QF.js";import"./omit-CL1mRNSF.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
