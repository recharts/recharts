import{r as f,R as e}from"./iframe-0HjqKS0h.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DtBtO1iP.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BQ_O_RFp.js";import{C as k}from"./ComposedChart-BZ_C8qcL.js";import{X as K}from"./XAxis-BQ7FkAZq.js";import{L as v}from"./Legend-BtGPITLn.js";import{B as a}from"./Bar-DrnSJRod.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-JXHKzV3B.js";import"./get-cmkoey9f.js";import"./Label-DJa2TODg.js";import"./Text-ZGCOILcP.js";import"./ZIndexLayer-zhe-uwUK.js";import"./index-DzF81kah.js";import"./index-4sGUrK4U.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BJakT1U2.js";import"./redux-toolkit.esm-VxZ48yk8.js";import"./axisSelectors-BQDi_nlt.js";import"./diverging-BxfhH3Mf.js";import"./CartesianAxis-DiOXKMNG.js";import"./Layer-DlCWLBL8.js";import"./types-BrIIi7bn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CuiZab8b.js";import"./index--l-DTrnD.js";import"./index-BOTxGnpf.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CzPgv8Af.js";import"./index-CPKGKlXX.js";import"./fillDefinitions-CNopHVpq.js";import"./CartesianChart-BCdBlz16.js";import"./chartDataContext-BdttoquR.js";import"./CategoricalChart-D-pVtzT6.js";import"./Symbols-BLnjTlNm.js";import"./symbol-K5Zdsukl.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CeqoaP8o.js";import"./uniqBy-BUOzp5Tf.js";import"./iteratee-gT87PB07.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-B-GBRQrf.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-14cTNLgv.js";import"./useAnimationId-CF__9mLW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DNOOZcRR.js";import"./tooltipContext-DvspMOUG.js";import"./ErrorBarContext-Chwmbz4I.js";import"./activeStyles-Cwl1MzXv.js";import"./SetGraphicalItem-BpSORNfa.js";import"./getZIndexFromUnknown-Catb3jEg.js";import"./useEffectiveDataKey-Ctim1ENV.js";import"./useZoomAwareAnimation-RqSGrh4F.js";import"./omit-Cv0SuSKx.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
