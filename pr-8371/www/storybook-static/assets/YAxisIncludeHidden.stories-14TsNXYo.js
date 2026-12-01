import{r as f,R as e}from"./iframe-u1xCTAW2.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DONpnTyB.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BuBApvkl.js";import{C as k}from"./ComposedChart-DADK0PYi.js";import{X as K}from"./XAxis-DtuVrTc_.js";import{L as v}from"./Legend-DdVHOK-k.js";import{B as a}from"./Bar-DrJIoONg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw7JMETi.js";import"./get-cmkoey9f.js";import"./Label-CxV6AjGt.js";import"./Text-CWLns9Dt.js";import"./ZIndexLayer-Do12BoKr.js";import"./index-Cg0cU_uw.js";import"./index-C6DwbUyl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DPnnWi84.js";import"./redux-toolkit.esm-BgVjGbC9.js";import"./axisSelectors-Bp7MKrku.js";import"./diverging-BOsEBQmo.js";import"./CartesianAxis-Mj97baEt.js";import"./Layer-CaQKJFkG.js";import"./types-CUKKA6L7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CsT9hj6E.js";import"./index-RzvIT3DF.js";import"./index-92KwmuRc.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DwrQi-1d.js";import"./index-BGvo_Mkz.js";import"./fillDefinitions-qbJJd4kg.js";import"./CartesianChart-B-KwrFm1.js";import"./chartDataContext-ClF65Mmp.js";import"./CategoricalChart-y76Q3jeo.js";import"./Symbols-sMIlV0cB.js";import"./symbol-Bk6FPoQI.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DwxYRAl6.js";import"./uniqBy-C7tCd9PP.js";import"./iteratee-QhEAgeIw.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-WstE-dSO.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B00gqT_C.js";import"./useAnimationId-BTQzrLH6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-R88qMPyv.js";import"./tooltipContext-DTwatc85.js";import"./ErrorBarContext-Cy665MFW.js";import"./activeStyles-in0opgbm.js";import"./SetGraphicalItem-BbxXO6a3.js";import"./getZIndexFromUnknown-CsBoRY6T.js";import"./useEffectiveDataKey-DL1rIyOy.js";import"./useZoomAwareAnimation-BKu6fE8y.js";import"./omit-Do8yEoON.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
