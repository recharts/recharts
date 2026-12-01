import{r as f,R as e}from"./iframe-YL_PP-H5.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DUkidt5Z.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-o_Jl1Ctz.js";import{C as k}from"./ComposedChart-DofSlwCY.js";import{X as K}from"./XAxis-BxH3TZtJ.js";import{L as v}from"./Legend-l2jK_1WK.js";import{B as a}from"./Bar-DzqWQiAF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B0tSW02r.js";import"./get-cmkoey9f.js";import"./Label-CG-lSyxE.js";import"./Text-DpYX2Y7U.js";import"./ZIndexLayer-GPN48Rn9.js";import"./index-CjpWKSVx.js";import"./index-D6wf5sSY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D02YtfXO.js";import"./redux-toolkit.esm-DNbf2XK8.js";import"./axisSelectors-Dw_Mz6Hu.js";import"./diverging-DJbSUCWJ.js";import"./CartesianAxis-C4l7UGlq.js";import"./Layer-A6O24vVi.js";import"./types-BFtAwCKs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CPkPmtwf.js";import"./index-Dbh-3tEP.js";import"./index-BNsGIccR.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BOOiVFMR.js";import"./index-oIggyM64.js";import"./fillDefinitions-DaFeBWfD.js";import"./CartesianChart-Bp-JkeVK.js";import"./chartDataContext-DQuQmbIQ.js";import"./CategoricalChart-CsCSFqJf.js";import"./Symbols-CS6I9NHa.js";import"./symbol-BxcplN43.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C0VhogHh.js";import"./uniqBy-WKgWSWkz.js";import"./iteratee-D0peAXlB.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-htO4cNd7.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C1GTUc8n.js";import"./useAnimationId-JZiSQk5y.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cp55-W_J.js";import"./tooltipContext-DsbWu3ZD.js";import"./ErrorBarContext-mm8RkKec.js";import"./activeStyles-CwMfwsK0.js";import"./SetGraphicalItem-DoVSHjTh.js";import"./getZIndexFromUnknown-BJRpCNzm.js";import"./useEffectiveDataKey-DNdBFgb_.js";import"./useZoomAwareAnimation-CjB_oD6F.js";import"./omit-B44pGkRn.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
