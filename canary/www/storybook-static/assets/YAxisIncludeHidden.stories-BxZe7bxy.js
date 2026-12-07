import{r as f,R as e}from"./iframe-DrO2pF4n.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CIVxQFA6.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CYlY3U4L.js";import{C as k}from"./ComposedChart-Gbp0U4hE.js";import{X as K}from"./XAxis-DeX8BCu1.js";import{L as v}from"./Legend-CefOU5z1.js";import{B as a}from"./Bar-B6EnXnHb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dnt9swib.js";import"./get-cmkoey9f.js";import"./Label-CKWQY3K7.js";import"./Text-D2lIgNe9.js";import"./ZIndexLayer-f-upwzmC.js";import"./index-CieacA8s.js";import"./index-CKUo5ZQv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CuTcp4t5.js";import"./redux-toolkit.esm-bSAI8GOK.js";import"./axisSelectors-Bbh3fchb.js";import"./diverging-8NXWakTb.js";import"./CartesianAxis-DIz3z3bB.js";import"./Layer-B1l1D3gS.js";import"./types-CKGS4QeT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bd459vbc.js";import"./index-CVL2zrFQ.js";import"./index-CJfHb6C_.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DGHoGGQg.js";import"./index-BPdUxO02.js";import"./fillDefinitions-BbeyD_ZQ.js";import"./CartesianChart-BDhhO7EM.js";import"./chartDataContext-C1bsNEPw.js";import"./CategoricalChart-UDg0BP9m.js";import"./Symbols-we_U8oIJ.js";import"./symbol-CvndgDHH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Clufx5-g.js";import"./uniqBy-CRsbAN9e.js";import"./iteratee-_gxRtCeK.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Ct4k0MJ_.js";import"./Rectangle-BOgEnWjL.js";import"./useAnimationId-CKle67R0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-iQrZ7r5S.js";import"./tooltipContext-BAyeOn1S.js";import"./ErrorBarContext-D-N-mq5j.js";import"./activeStyles-Vax7Shxi.js";import"./SetGraphicalItem-XZgGPbik.js";import"./getZIndexFromUnknown-D7ysjJOE.js";import"./useEffectiveDataKey-6LaKyej8.js";import"./useZoomAwareAnimation-Do3dRZbR.js";import"./omit-DjdcylzX.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
