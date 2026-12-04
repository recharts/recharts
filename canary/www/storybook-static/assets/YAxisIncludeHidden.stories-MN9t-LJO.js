import{r as f,R as e}from"./iframe-CkghGc69.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BkQwoS-x.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CbuU-qtN.js";import{C as k}from"./ComposedChart-BpNB6-4z.js";import{X as K}from"./XAxis-DVA0XqZA.js";import{L as v}from"./Legend-ecUdu9S5.js";import{B as a}from"./Bar-B75dv0sr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9r4YQbX.js";import"./get-cmkoey9f.js";import"./Label-o4i-pj7T.js";import"./Text-lNoWGpxU.js";import"./ZIndexLayer-BpVl2K-N.js";import"./index-BS5Xodv3.js";import"./index-chSOPKdE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-HJwF7b7F.js";import"./redux-toolkit.esm-C2TX7JrN.js";import"./axisSelectors-DWeWAfIG.js";import"./diverging-xkk5Lrdr.js";import"./CartesianAxis-DByG4XpA.js";import"./Layer-DMCYltUk.js";import"./types-xBZN9QZD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BbCnJOAS.js";import"./index-D4e2OEcr.js";import"./index-BrFZa8Gt.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-B9meaEX6.js";import"./index-C35dWWnb.js";import"./fillDefinitions-By2o57H2.js";import"./CartesianChart-D3RMcRfW.js";import"./chartDataContext-BmVWOha9.js";import"./CategoricalChart-CceF3EL8.js";import"./Symbols-CcQd6Cs7.js";import"./symbol-DshqbUzo.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DBbDQq5n.js";import"./uniqBy-C-7OTFZw.js";import"./iteratee-BsVDQrDs.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BLluqAzB.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Ppl-hx6K.js";import"./useAnimationId-Bt908mbB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DPeph3oA.js";import"./tooltipContext-Bi7BuOye.js";import"./ErrorBarContext-DIKRDG8X.js";import"./activeStyles-HdsBGSDH.js";import"./SetGraphicalItem-BJoVdSIx.js";import"./getZIndexFromUnknown-B2SNCDrq.js";import"./useEffectiveDataKey-D-5e-IPA.js";import"./useZoomAwareAnimation-DhioDyT1.js";import"./omit-BiaS71oZ.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
