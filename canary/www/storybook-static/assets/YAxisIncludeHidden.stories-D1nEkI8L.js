import{r as f,R as e}from"./iframe-CMoD9lim.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BpJaPjXx.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CG49Pjdz.js";import{C as k}from"./ComposedChart-BqXmuVXf.js";import{X as K}from"./XAxis-DsMl6QNj.js";import{L as v}from"./Legend-DkSsRzVE.js";import{B as a}from"./Bar-DkWcO0Te.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yfYxX40z.js";import"./get-CjriyByo.js";import"./Label-DbUMlf8U.js";import"./Text-BUh1Y8o7.js";import"./ZIndexLayer-B0AaZENQ.js";import"./index-ff2Z7khU.js";import"./index-BOuJlj_C.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B_exPFge.js";import"./redux-toolkit.esm-D7K7OKLs.js";import"./axisSelectors-BqK4FS8e.js";import"./diverging-BqW53hk1.js";import"./CartesianAxis-D7xZBhZR.js";import"./Layer-CBqor8LB.js";import"./types-CoUzEILh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-uLqqubYp.js";import"./index-BySAyKyj.js";import"./index-BtZP3qJx.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BlHWXmTO.js";import"./index-DK32M0Q9.js";import"./fillDefinitions-Bb_xbQv8.js";import"./CartesianChart-D91Tj77U.js";import"./chartDataContext-B7jhRwFH.js";import"./CategoricalChart-GHPHekc5.js";import"./Symbols-B3tfcZWg.js";import"./symbol-1Y5mqw-P.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-ChACINPU.js";import"./uniqBy-CuY7s1tO.js";import"./iteratee-C3yS0NCc.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-DGLxxQeu.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-ht_DVSud.js";import"./useAnimationId-4IQWKMnC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BY6VCKnK.js";import"./tooltipContext-KwE8TmVf.js";import"./ErrorBarContext-DZYZBLV0.js";import"./activeStyles-Bp5aHhVG.js";import"./SetGraphicalItem-DxRePB76.js";import"./getZIndexFromUnknown-Ebr3ycAD.js";import"./useEffectiveDataKey-B7WkYjY5.js";import"./omit-U7guBaKK.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
