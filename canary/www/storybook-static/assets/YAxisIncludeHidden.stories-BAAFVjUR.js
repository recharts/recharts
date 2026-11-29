import{r as f,R as e}from"./iframe-DVtU0N0E.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-C7__K7Cx.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BK7d0DpW.js";import{C as k}from"./ComposedChart-DDHt6zrf.js";import{X as K}from"./XAxis-Dq-K3ovz.js";import{L as v}from"./Legend-CAhheVWD.js";import{B as a}from"./Bar-DqeNO_tL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-n2izV-fN.js";import"./get-CjriyByo.js";import"./Label-CeiAtsZo.js";import"./Text-CwD9qAIi.js";import"./ZIndexLayer-CB56HWwt.js";import"./index-D1RFq_Cz.js";import"./index-BpUdN7xy.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C0J0ynjw.js";import"./redux-toolkit.esm-DLRu6B22.js";import"./axisSelectors-mY6oKJUw.js";import"./diverging-shtQwRm1.js";import"./CartesianAxis-COHsW-qB.js";import"./Layer-CGG1RLmj.js";import"./types-BGil_Wxb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-x4VcD6RQ.js";import"./index-C99k9CkK.js";import"./index-SEgGOxdc.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DwftD5Dh.js";import"./index-Cm-iD8rG.js";import"./fillDefinitions-B2u_letr.js";import"./CartesianChart-CTw6XB28.js";import"./chartDataContext--iOCIHT8.js";import"./CategoricalChart-jvisCXas.js";import"./Symbols-cB012Emw.js";import"./symbol-BukDrgRs.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-8J-MzOez.js";import"./uniqBy-CBFhfsOj.js";import"./iteratee-B6mRCVqg.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-BUgymvcQ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BV2TPOOd.js";import"./useAnimationId-KA_PVeZZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Wvw6u__J.js";import"./tooltipContext-BTB0eNBl.js";import"./ErrorBarContext-D2en7b6S.js";import"./activeStyles-DxJh8bvb.js";import"./SetGraphicalItem-CFz_Ld5z.js";import"./getZIndexFromUnknown-zpT16sbM.js";import"./useEffectiveDataKey-Dxumv4aj.js";import"./omit-DYU2XhN5.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
