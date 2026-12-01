import{r as f,R as e}from"./iframe-BYw1vQXE.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Bh1-84hh.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BiuY3UCH.js";import{C as k}from"./ComposedChart-CKipoRNP.js";import{X as K}from"./XAxis-DvaNBfvP.js";import{L as v}from"./Legend-DKf4yICa.js";import{B as a}from"./Bar-CxBlN_sZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Iii6Xr.js";import"./get-CjriyByo.js";import"./Label-CaQT8rnQ.js";import"./Text-DNo-lGGk.js";import"./ZIndexLayer-C19kR_lf.js";import"./index-DPRN1u_1.js";import"./index-DDqXG5RE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9oF3Mov.js";import"./redux-toolkit.esm-uo27zjqU.js";import"./axisSelectors-YWnrHoUe.js";import"./diverging-CwzVd2il.js";import"./CartesianAxis-CeaxSTqW.js";import"./Layer-CYxANzaP.js";import"./types--0kwafPt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbQlfvxb.js";import"./index-BVT4pf0j.js";import"./index-C0OyPTz2.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CBQAwB35.js";import"./index-BZxXaJzV.js";import"./fillDefinitions-C-EPq_FB.js";import"./CartesianChart-DDMlKWLO.js";import"./chartDataContext-B-Ycm7Px.js";import"./CategoricalChart-BIDPcgSM.js";import"./Symbols-CQAYP1ur.js";import"./symbol-D9IRPnlK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CIteND0-.js";import"./uniqBy-DcQps1l7.js";import"./iteratee-ODMOedLN.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-CuFbejt8.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-bm7EZpPL.js";import"./useAnimationId-Bx_BE1g1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DPKHGza7.js";import"./tooltipContext-DjJeY_WD.js";import"./ErrorBarContext-iBXzlKYg.js";import"./activeStyles-COisyOAW.js";import"./SetGraphicalItem-CKRf7jAC.js";import"./getZIndexFromUnknown-CpBGCTPm.js";import"./useEffectiveDataKey-peqDNkXf.js";import"./useZoomAwareAnimation-x35nlkqy.js";import"./omit-CVnogmmg.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
