import{r as f,R as e}from"./iframe-xSamMAt2.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-5PmpudOZ.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B6D6nz-k.js";import{C as k}from"./ComposedChart-C7a_sLpP.js";import{X as K}from"./XAxis-BWXm8WcY.js";import{L as v}from"./Legend-gyu4i9r7.js";import{B as a}from"./Bar-CPXwGxE1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CtACSbDX.js";import"./get-cmkoey9f.js";import"./Label-BmcTDRwN.js";import"./Text-Bj5BgFXV.js";import"./ZIndexLayer-CcrcQCA5.js";import"./index-BzYhw7Lt.js";import"./index-CWLdq_UW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-YAUNslfK.js";import"./redux-toolkit.esm-CSe0YdrT.js";import"./axisSelectors-DpYndHRi.js";import"./diverging-DFzsg-L-.js";import"./CartesianAxis-BmjIZ0ze.js";import"./Layer-CTGc-K0x.js";import"./types-Dtqsw26i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CDedQplA.js";import"./index-CEUvqRlK.js";import"./index-COYBghZ-.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D6nDSK0V.js";import"./index-l1LLXQv5.js";import"./fillDefinitions-DCVd5027.js";import"./CartesianChart-DeImSvwo.js";import"./chartDataContext-Cw90ouW-.js";import"./CategoricalChart-hgi4u2Cj.js";import"./Symbols-8NcEaW1n.js";import"./symbol-CaD_siND.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DjkJSqwp.js";import"./uniqBy-CSMnZM2x.js";import"./iteratee-DE2nildX.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-7xRwLWjJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B103WnDL.js";import"./useAnimationId-MZK6ttd2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-8tt5vLaA.js";import"./tooltipContext-CmzedpGX.js";import"./ErrorBarContext-DbhMGC4y.js";import"./activeStyles-DhY_mseZ.js";import"./SetGraphicalItem-Jn4xtAjv.js";import"./getZIndexFromUnknown-DIByprCf.js";import"./useEffectiveDataKey-Cw5fZiBr.js";import"./useZoomAwareAnimation-C-5zgueW.js";import"./omit-CUBvVYrc.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
