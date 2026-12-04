import{r as f,R as e}from"./iframe-C-T4iXIq.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-WvUDdKnD.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-OeY4egto.js";import{C as k}from"./ComposedChart-DnXc9wan.js";import{X as K}from"./XAxis-C_ThF_v1.js";import{L as v}from"./Legend-TPtUrxfY.js";import{B as a}from"./Bar-BVM7EwNn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cegz2Mip.js";import"./get-cmkoey9f.js";import"./Label-CRUuRLyQ.js";import"./Text-Dz3u7fH_.js";import"./ZIndexLayer-zOAXT7Uv.js";import"./index-Cz7hdPIF.js";import"./index-DeBWm_Jz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CyM-Qa5u.js";import"./redux-toolkit.esm-C48PnOmm.js";import"./axisSelectors-Bzq4z5Ia.js";import"./diverging-BvXiNdFa.js";import"./CartesianAxis-CB9mOkTq.js";import"./Layer-CM56TElF.js";import"./types-IjEUC93m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BNi4GYX_.js";import"./index-3dJl6oyJ.js";import"./index-Cm4OMQnl.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CXy24G8O.js";import"./index-D5x_492X.js";import"./fillDefinitions-CmYwYQB0.js";import"./CartesianChart-CGm55Fdi.js";import"./chartDataContext-c38AbvjC.js";import"./CategoricalChart-DAImXQ5P.js";import"./Symbols-DTimP2h_.js";import"./symbol-CKODqStz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BBlEMqw3.js";import"./uniqBy-CkcCxMlR.js";import"./iteratee-g_bUdjto.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-UDWDgneh.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-E8M_rtYK.js";import"./useAnimationId-CNFxS5Q_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-fhmi984_.js";import"./tooltipContext-DrxLxkyk.js";import"./ErrorBarContext-DkwHiG3E.js";import"./activeStyles-Db3OfZNe.js";import"./SetGraphicalItem-CSnxZBV5.js";import"./getZIndexFromUnknown-DTcoudf7.js";import"./useEffectiveDataKey-B3vIXMnQ.js";import"./useZoomAwareAnimation-CXbE0FQ8.js";import"./omit-B36YVaCj.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
