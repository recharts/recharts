import{r as f,R as e}from"./iframe-DZfJTIw5.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DmoDHip2.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D367QOeS.js";import{C as k}from"./ComposedChart-YYHLZ9W5.js";import{X as K}from"./XAxis-_3_5SKUf.js";import{L as v}from"./Legend-vKDq1fjh.js";import{B as a}from"./Bar-DIbWFmH7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-VdIrAHVm.js";import"./get-cmkoey9f.js";import"./Label-QsOIE7RM.js";import"./Text-BQ0n2fZH.js";import"./ZIndexLayer-DUU0vSL6.js";import"./index-C-BlHFhq.js";import"./index-Djj6N2wC.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-9RuZC31O.js";import"./redux-toolkit.esm-DtDLN2J2.js";import"./axisSelectors-DQQ2XRDG.js";import"./diverging-Bsd-0iIx.js";import"./CartesianAxis-D6RAxW2s.js";import"./Layer-B8c99vFy.js";import"./types-Df2-yJs-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BxobEBa_.js";import"./index-BN7SKSKb.js";import"./index-CtNa1L9u.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BEpzi2wv.js";import"./index-Cuoh9Zc5.js";import"./fillDefinitions-DZb5YOkT.js";import"./CartesianChart-zD24zNja.js";import"./chartDataContext-Bix_x1zR.js";import"./CategoricalChart-BCTl5kZt.js";import"./Symbols-DgtzncYt.js";import"./symbol-DCpgrEzt.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-8va201Xo.js";import"./uniqBy-CRMy7MOl.js";import"./iteratee-DhEQ_70a.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-C9umQAxh.js";import"./Rectangle-FPaNB4Xd.js";import"./useAnimationId-CnkN0GWo.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CCxREJgy.js";import"./tooltipContext-JWS9-eXx.js";import"./ErrorBarContext-BMyx3_cT.js";import"./activeStyles-DXo_cwT8.js";import"./SetGraphicalItem-N1IQmC9t.js";import"./getZIndexFromUnknown-rvKyPw7M.js";import"./useEffectiveDataKey-LrghfKU9.js";import"./useZoomAwareAnimation-BiA7zD04.js";import"./omit-ArNjP_3Y.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
