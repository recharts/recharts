import{r as f,R as e}from"./iframe-CWoGHxf8.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BTGC2KHI.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BQX3XsHd.js";import{C as k}from"./ComposedChart-xbwkQjsS.js";import{X as K}from"./XAxis-DrCM7Dxi.js";import{L as v}from"./Legend-D02ZRNGJ.js";import{B as a}from"./Bar-BZqu-1VB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8kwQDZ0.js";import"./get-cmkoey9f.js";import"./Label-Cg31yUBV.js";import"./Text-CJoMYxzc.js";import"./ZIndexLayer-ClJp8mwf.js";import"./index-qq_kMHS9.js";import"./index-ls4pvsPr.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DBTLOwpK.js";import"./redux-toolkit.esm-DAvHi9Tt.js";import"./axisSelectors-BXC-MjEC.js";import"./diverging-4_dKfFtP.js";import"./CartesianAxis-OaNfMQKj.js";import"./Layer-DRjEr_2A.js";import"./types-Cf-rVkLv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dzr_8ptJ.js";import"./index-Lu2Mpd1b.js";import"./index-ewOs-ZSe.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CeBqwotp.js";import"./index-D93Ue2bV.js";import"./fillDefinitions-CHN_OuMN.js";import"./CartesianChart-CXI-ZOTq.js";import"./chartDataContext-BIx7qMNO.js";import"./CategoricalChart-f5ggZM58.js";import"./Symbols-CDcTmsbC.js";import"./symbol-BTK5Jv-4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BaVqDOD-.js";import"./uniqBy-BN83keGp.js";import"./iteratee-BQjqfse2.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Dvcctz1G.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CouTGaC8.js";import"./useAnimationId-CdcjNWK2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BqAgBTuq.js";import"./tooltipContext-B2kl5yG3.js";import"./ErrorBarContext-DioXmZz5.js";import"./activeStyles-BmJB1i1X.js";import"./SetGraphicalItem-BarT5RdL.js";import"./getZIndexFromUnknown-Bp-RVS0x.js";import"./useEffectiveDataKey-BOAKXZKE.js";import"./useZoomAwareAnimation-mTujtTql.js";import"./omit-B8I5aD6K.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
