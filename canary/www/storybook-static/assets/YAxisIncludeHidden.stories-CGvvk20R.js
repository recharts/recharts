import{r as f,R as e}from"./iframe-de_iHg7s.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BAUXbMMh.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BxYYqZ07.js";import{C as k}from"./ComposedChart-EO92AtHg.js";import{X as K}from"./XAxis-CaU4Jfox.js";import{L as v}from"./Legend-Bs6g9VCR.js";import{B as a}from"./Bar-DOLwk1Vn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3y8yVXc.js";import"./get-cmkoey9f.js";import"./Label-CVnnmEII.js";import"./Text-CRBpC81N.js";import"./ZIndexLayer-DR-wNcjM.js";import"./index-DVX_qNoT.js";import"./index-DSF_1H5X.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-1GuFaS2O.js";import"./redux-toolkit.esm-D33U7jXK.js";import"./axisSelectors-CNVKbFNz.js";import"./diverging-DK4LpQ2Y.js";import"./CartesianAxis-Bj6NpR-L.js";import"./Layer-D47fj02h.js";import"./types-DjcqQXp1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-AjKaEQMd.js";import"./index-DYoePCKx.js";import"./index-CW8QIe0z.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Bq99EamB.js";import"./index-Ck8bdvFQ.js";import"./fillDefinitions-CPXFx2mX.js";import"./CartesianChart-9gDdvWTT.js";import"./chartDataContext-CAsA25n0.js";import"./CategoricalChart-DAms0fKp.js";import"./Symbols-BDOrpCEX.js";import"./symbol-CvFcjDT6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CXQKupgw.js";import"./uniqBy-B4c4IAOS.js";import"./iteratee-CHWOz5-R.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-B2IS8F-8.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CgiK43hB.js";import"./useAnimationId-DG6sRNYx.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BT3KYPD3.js";import"./tooltipContext-BoQsKwNe.js";import"./ErrorBarContext-DAmuLl83.js";import"./activeStyles-C0nKBMtR.js";import"./SetGraphicalItem-DnfpyR3Q.js";import"./getZIndexFromUnknown-Btgc9nmm.js";import"./useEffectiveDataKey-C2sXqLJq.js";import"./useZoomAwareAnimation-CpHDTsTc.js";import"./omit-B8Bd4BXG.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
