import{r as f,R as e}from"./iframe-DfSnZvuz.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DLWMwNMW.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DurhdZTT.js";import{C as k}from"./ComposedChart-BFs9fa_1.js";import{X as K}from"./XAxis-OD8l1KYP.js";import{L as v}from"./Legend-BXicRdoM.js";import{B as a}from"./Bar-8N6E3riZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dvw24XjR.js";import"./get-CjriyByo.js";import"./Label-3pb1MKpo.js";import"./Text-BE5iEJF9.js";import"./ZIndexLayer-DtkhB6nX.js";import"./index-BMXxWAp8.js";import"./index-CzLjO5NR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C0Yk5CNd.js";import"./redux-toolkit.esm-BieXJFIZ.js";import"./axisSelectors-D5wubfzI.js";import"./diverging-Q01JIjvs.js";import"./CartesianAxis-CBlfC8_C.js";import"./Layer-B-unh7Kl.js";import"./types-Dn5bkPEL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-VvBzwVKH.js";import"./index-CcJVkiYx.js";import"./index-CGWrVlCd.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CJ2HrhZ4.js";import"./index-B9mWq4io.js";import"./fillDefinitions-X7OEgOmG.js";import"./CartesianChart-DzAxZRQI.js";import"./chartDataContext-C7yJWCEM.js";import"./CategoricalChart-BCsSt40e.js";import"./Symbols-CYYvGMRm.js";import"./symbol-5uIg1SL5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BBJdxyrj.js";import"./uniqBy-WG6Jcx-m.js";import"./iteratee-CokmgVZA.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Dvfl961h.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BOspgjqG.js";import"./useAnimationId-7U84hqlj.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D-aCjSw5.js";import"./tooltipContext-C30DTaY3.js";import"./ErrorBarContext-BhdHzI23.js";import"./activeStyles-CyR7j75i.js";import"./SetGraphicalItem-Bhb7bUO5.js";import"./getZIndexFromUnknown-DlQqD4Wq.js";import"./useEffectiveDataKey-W_yl2y27.js";import"./omit-BeBS2Vpp.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
