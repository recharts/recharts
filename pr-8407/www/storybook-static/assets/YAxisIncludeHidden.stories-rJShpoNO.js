import{r as f,R as e}from"./iframe-r--bDPJ2.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CpB0Hw3T.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B3ObGt2H.js";import{C as k}from"./ComposedChart-Cw81qeWK.js";import{X as K}from"./XAxis-BfJIFYQR.js";import{L as v}from"./Legend-Dz6WYuQM.js";import{B as a}from"./Bar-CwriNMUm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BxcP_ky4.js";import"./get-cmkoey9f.js";import"./Label-Ar-4jN84.js";import"./Text-B2uogxMW.js";import"./ZIndexLayer-BwPsiDqz.js";import"./index-Bp5Qp2ML.js";import"./index-DtsV3PRW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CMlwLlPo.js";import"./redux-toolkit.esm-CGCMMJxh.js";import"./axisSelectors-YQqJNKaN.js";import"./diverging-Piu_jCyK.js";import"./CartesianAxis-Whd8aKHC.js";import"./Layer-DfuWr1iD.js";import"./types-IWjbOrOV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DIWC58ia.js";import"./index-BWu0RBmb.js";import"./index-Bu5Lw8A9.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CRJ2A0Sp.js";import"./index-BZulcp9X.js";import"./fillDefinitions-5yyCAOjU.js";import"./CartesianChart-BBVeq3T6.js";import"./chartDataContext-b821UKde.js";import"./CategoricalChart-DhuCZcJ7.js";import"./Symbols-DCUMNzSW.js";import"./symbol-BCNj-S4D.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D5D8U6Nh.js";import"./uniqBy-BlX3gXP0.js";import"./iteratee-nmyMk7al.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-3ko2a2x7.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DKK3Vp5A.js";import"./useAnimationId-DjxDXZV3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmzttNgz.js";import"./tooltipContext-DrsAGvF7.js";import"./ErrorBarContext-C7aYmSOV.js";import"./activeStyles-sXci804n.js";import"./SetGraphicalItem-C-dzTAS1.js";import"./getZIndexFromUnknown-Mw24855A.js";import"./useEffectiveDataKey-BuGj1WyN.js";import"./useZoomAwareAnimation-DZl4BTPF.js";import"./omit-BTQo7rCk.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
