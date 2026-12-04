import{r as f,R as e}from"./iframe-NKnUPUei.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CRt90hVp.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CFgbRenr.js";import{C as k}from"./ComposedChart-CEgmjhfI.js";import{X as K}from"./XAxis-DFFXpHoI.js";import{L as v}from"./Legend-Dr22Jsf0.js";import{B as a}from"./Bar-6dsauV2X.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-yG2RjKoG.js";import"./get-cmkoey9f.js";import"./Label-BGsqUgGl.js";import"./Text-D_40tThc.js";import"./ZIndexLayer-Dx5WCXAd.js";import"./index-Not4Abyi.js";import"./index-CEwmploh.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CRge828i.js";import"./redux-toolkit.esm-D0ITJJb9.js";import"./axisSelectors-LxwumFks.js";import"./diverging-DaR7Rb5F.js";import"./CartesianAxis-CqFAjo5M.js";import"./Layer-ByHTmY5Q.js";import"./types-DAW8AK5r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-E-dgeeDz.js";import"./index-D_xqp8B4.js";import"./index-SY6KJH1m.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-WeGSjJiF.js";import"./index-DTp8Topf.js";import"./fillDefinitions-oBmelg2O.js";import"./CartesianChart-NOMh5sqo.js";import"./chartDataContext-BwuLtir5.js";import"./CategoricalChart-BMG1Gq4M.js";import"./Symbols-q9bCfGpr.js";import"./symbol-CzU7xSv4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-iSfAuSky.js";import"./uniqBy-B5Qnk7G3.js";import"./iteratee-nVI-GBhP.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-B8NdqU6F.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cg6Htle1.js";import"./useAnimationId-DKBDZfNH.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DUSqC2Kv.js";import"./tooltipContext-BYdC9UfW.js";import"./ErrorBarContext-D4_J8GdK.js";import"./activeStyles-CHRfBdNS.js";import"./SetGraphicalItem-hmfhjggS.js";import"./getZIndexFromUnknown-Cq8xKCxc.js";import"./useEffectiveDataKey-C_nRlWvt.js";import"./useZoomAwareAnimation-Gw5ZNRN4.js";import"./omit-CoS53A6A.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
