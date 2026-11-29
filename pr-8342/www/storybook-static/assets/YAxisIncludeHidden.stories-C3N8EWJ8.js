import{r as f,R as e}from"./iframe-DhOEC_qw.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CEXuafCj.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CzLE3Qe9.js";import{C as k}from"./ComposedChart-BppTBg3a.js";import{X as K}from"./XAxis-e45pm8q8.js";import{L as v}from"./Legend-Cc_mCDkm.js";import{B as a}from"./Bar-CiGsC8dP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-h0ODYirK.js";import"./get-CjriyByo.js";import"./Label-DEWlbn3W.js";import"./Text-Cq1QuCI3.js";import"./ZIndexLayer-DOI9JIsU.js";import"./index-Cv71of_I.js";import"./index-BCqwfwVx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-58FKv77D.js";import"./redux-toolkit.esm-LSuXxbIj.js";import"./axisSelectors-qpFC53ZA.js";import"./diverging-CHenngTY.js";import"./CartesianAxis-CoA1MVqP.js";import"./Layer-Djz-EMaP.js";import"./types-C0kFfdZ0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CkhHIjKk.js";import"./index-COKKf_k6.js";import"./index-CO4jyV9L.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-B-GT3Kv8.js";import"./index-DCT0vr9A.js";import"./fillDefinitions-BHHe33OW.js";import"./CartesianChart-Du4vGCFw.js";import"./chartDataContext-BhOs5_ne.js";import"./CategoricalChart-CWTi5mmU.js";import"./Symbols-Bu6LC_GK.js";import"./symbol-CtdI88sD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-JKRcb9rE.js";import"./uniqBy-Ci_Ahz_1.js";import"./iteratee-Bs7Kuy13.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-DIQT1m5g.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Clo7Fwz_.js";import"./useAnimationId-By9WiNax.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D0OeAS02.js";import"./tooltipContext-DW61o0BL.js";import"./ErrorBarContext-DDsKaIJs.js";import"./activeStyles-Knw5fXj9.js";import"./SetGraphicalItem-D4wuaFcB.js";import"./getZIndexFromUnknown-BlV_osF6.js";import"./useEffectiveDataKey-DK5-xzcN.js";import"./omit-DTK0f-73.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
