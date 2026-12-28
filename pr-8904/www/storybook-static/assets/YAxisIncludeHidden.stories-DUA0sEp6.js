import{r as f,R as e}from"./iframe-DF1Q3x1o.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DzvfisEN.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-oiyVUOqB.js";import{C as k}from"./ComposedChart-wkRvUEpp.js";import{X as K}from"./XAxis-CvupyN7D.js";import{L as v}from"./Legend-cm3wF78P.js";import{B as a}from"./Bar-jo2WBKEg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CpJgX_s3.js";import"./get-DkFe6FfX.js";import"./Label-DxcElzn6.js";import"./Text-Xz3CCXFI.js";import"./ZIndexLayer-CY40Bt-a.js";import"./index-B5MtOvdU.js";import"./index-BhSfkske.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BgcJCGYP.js";import"./redux-toolkit.esm-CxbCpZ-b.js";import"./zoomAnimationRegistry-DQcHpee-.js";import"./renderedTicksSlice-CDknNQz1.js";import"./index-bbrzqV2B.js";import"./index-B9CVoIY6.js";import"./axisSelectors-BU7H0wBM.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bl6Ermxa.js";import"./tags-1ets24TJ.js";import"./Layer-C4Z2nVZV.js";import"./types-6GWKGlZC.js";import"./getTicks-Ckga1Uux.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CjlYmymF.js";import"./index-GInvtDBq.js";import"./fillDefinitions-uUVGEANC.js";import"./CartesianChart-CO6yCT0y.js";import"./chartDataContext-DTdOGR52.js";import"./CategoricalChart-vjj6AyY0.js";import"./Symbols-CktCFtrr.js";import"./symbol-Cx-i_9Mk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DQXv0YSL.js";import"./Rectangle-CA2V-kDN.js";import"./useAnimationId-Bjj330Zu.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BLP-dgyN.js";import"./tooltipContext-zRi8Lt45.js";import"./ErrorBarContext-BDYUl74x.js";import"./activeRowSelectors-CjH15NrC.js";import"./activeStyles-DLqIXYEE.js";import"./SetGraphicalItem-_xBhUG73.js";import"./getZIndexFromUnknown-DJnp6IgU.js";import"./useEffectiveDataKey-CCbA0fo_.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
