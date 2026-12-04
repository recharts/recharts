import{r as f,R as e}from"./iframe-_vWdhhdZ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CJSP005x.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-vISoB9ZV.js";import{C as k}from"./ComposedChart-2muO0P-P.js";import{X as K}from"./XAxis-Cm66gSiz.js";import{L as v}from"./Legend-BKKQpP6Y.js";import{B as a}from"./Bar-DEB_QR_b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMSFLxT2.js";import"./get-cmkoey9f.js";import"./Label-CHa8f8_1.js";import"./Text-DPHt1UX_.js";import"./ZIndexLayer-DhrYxn8U.js";import"./index-D92F-wkQ.js";import"./index-Cs4a8RzT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-drBpGFwH.js";import"./redux-toolkit.esm-Du94eVF-.js";import"./axisSelectors-CUI3lld9.js";import"./diverging-UjbocUkm.js";import"./CartesianAxis-CisFfu4Z.js";import"./Layer-DETHE3SN.js";import"./types-BCLHk2vN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CyYueLvO.js";import"./index-FzRPuqlk.js";import"./index-C3tR4S-D.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BI0sLHyp.js";import"./index-D_xtcR2G.js";import"./fillDefinitions-DUYiNao8.js";import"./CartesianChart-CYXfaR9O.js";import"./chartDataContext-CNASIaEl.js";import"./CategoricalChart-B4Za4N1a.js";import"./Symbols-B2i8O9BB.js";import"./symbol-C4K4dYwS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DzsWkMvn.js";import"./uniqBy-CCMksIdQ.js";import"./iteratee-B0kBV2mW.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BnNcd44N.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cauei_9Q.js";import"./useAnimationId-Cy6WiX1q.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D6YqI1hu.js";import"./tooltipContext-DYa4iNdi.js";import"./ErrorBarContext-BI_Aq_zU.js";import"./activeStyles-Bmls3-gp.js";import"./SetGraphicalItem-BKYY-V5R.js";import"./getZIndexFromUnknown-Dj_aBxuX.js";import"./useEffectiveDataKey-BGBhUfOg.js";import"./useZoomAwareAnimation-CMfnXQsI.js";import"./omit-BrwCGekr.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
