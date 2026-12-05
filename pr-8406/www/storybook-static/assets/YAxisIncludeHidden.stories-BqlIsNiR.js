import{r as f,R as e}from"./iframe-Bckm5bSq.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BL4SoSjY.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dc5JtI-c.js";import{C as k}from"./ComposedChart-9E2WPKHy.js";import{X as K}from"./XAxis-ByQQOZqU.js";import{L as v}from"./Legend-6OS_C4cd.js";import{B as a}from"./Bar-C58DNNPq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CGI_cmml.js";import"./get-cmkoey9f.js";import"./Label-BET-qtSR.js";import"./Text-DcckGGFG.js";import"./ZIndexLayer-Ce0BzuUL.js";import"./index-Cjrycft9.js";import"./index-DBP3cwFb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C9Jrsgsn.js";import"./redux-toolkit.esm-99cO2mLl.js";import"./axisSelectors-dvWK1XrU.js";import"./diverging-BvBwnoAm.js";import"./CartesianAxis-BUUiV1vm.js";import"./Layer-DVeIVx2x.js";import"./types-CB5aRVN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-HVGeZEO5.js";import"./index-pJuYo8T5.js";import"./index-CDbvXbZO.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-TzGSj_9B.js";import"./index-wwkARlKu.js";import"./fillDefinitions-BEzn8evV.js";import"./CartesianChart-goz5FU2o.js";import"./chartDataContext-BUT4mBJw.js";import"./CategoricalChart-BylKW6yB.js";import"./Symbols-CXzRiPRq.js";import"./symbol-IDoegTkk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DEJFGpDN.js";import"./uniqBy-BWUW9bou.js";import"./iteratee-CuTkQ5LD.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BvYCFRPB.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BfhyAUT4.js";import"./useAnimationId-DpAyyOhG.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DruZJ-Tb.js";import"./tooltipContext-DsgVtj8u.js";import"./ErrorBarContext-Bck9rqac.js";import"./activeStyles-k8EIJGbI.js";import"./SetGraphicalItem-CUP2FA63.js";import"./getZIndexFromUnknown-BZ4ouraK.js";import"./useEffectiveDataKey-C4v9YVms.js";import"./useZoomAwareAnimation-BPSXg9xx.js";import"./omit-BhiFurzi.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
