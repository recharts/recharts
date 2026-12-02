import{r as f,R as e}from"./iframe-Ci7fIxTq.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-WBxINV4G.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CYNvekQq.js";import{C as k}from"./ComposedChart-DgYLHG9s.js";import{X as K}from"./XAxis-DJt_Ekm-.js";import{L as v}from"./Legend-DSw1I5by.js";import{B as a}from"./Bar-BWTW0Rei.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dtnaj5Ih.js";import"./get-cmkoey9f.js";import"./Label-hftUR_om.js";import"./Text-C2OEIonf.js";import"./ZIndexLayer-DzQeQLJT.js";import"./index-Do0BB5dj.js";import"./index-CLPTl5Fh.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B_K-RsL-.js";import"./redux-toolkit.esm-CBe3F4L0.js";import"./axisSelectors-DJW2bLVP.js";import"./diverging-DoU6mfz_.js";import"./CartesianAxis-De5ZquE4.js";import"./Layer-bJvDZT-a.js";import"./types-CA6XBQnJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B59zXgNl.js";import"./index-DRSwwpe0.js";import"./index-BW12FFlL.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-C_8syDAU.js";import"./index-BecRH1aD.js";import"./fillDefinitions-D_wQjOqF.js";import"./CartesianChart-tzYybs0q.js";import"./chartDataContext-0GYN-Vld.js";import"./CategoricalChart-D-LeNM4t.js";import"./Symbols-83CmWoMh.js";import"./symbol-C-AS8PIG.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CaGpyYu8.js";import"./uniqBy-CQb218Mc.js";import"./iteratee-CNReGfXF.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-D9YwH6sM.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-hNnwJuNf.js";import"./useAnimationId-6uIGqk-u.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D6jtIfaa.js";import"./tooltipContext-xBgU9zUk.js";import"./ErrorBarContext-CTad6QQl.js";import"./activeStyles-Bt3nODt3.js";import"./SetGraphicalItem-BrDFDDMX.js";import"./getZIndexFromUnknown-B133C2Px.js";import"./useEffectiveDataKey-Cz-ai00Z.js";import"./useZoomAwareAnimation-DP6gRdA9.js";import"./omit-BUlTJ8_q.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
