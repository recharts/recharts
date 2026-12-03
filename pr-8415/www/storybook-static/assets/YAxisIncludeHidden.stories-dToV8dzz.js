import{r as f,R as e}from"./iframe-YES2Ckz3.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Tl6FPEN-.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C5d_cOtr.js";import{C as k}from"./ComposedChart-BhSd27yf.js";import{X as K}from"./XAxis-D5ToUURY.js";import{L as v}from"./Legend-B1OJMB0M.js";import{B as a}from"./Bar-Bml7Axlg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2GmAlAKa.js";import"./get-cmkoey9f.js";import"./Label-kUxlwAH4.js";import"./Text-s3P3s4ya.js";import"./ZIndexLayer-CsNWDCff.js";import"./index-0mbndSKq.js";import"./index-Bbc2dnkx.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dg0UIG7h.js";import"./redux-toolkit.esm-DQJpilqE.js";import"./axisSelectors-DUTGQ1iL.js";import"./diverging-Bv6kkPpe.js";import"./CartesianAxis-CypXyGaK.js";import"./Layer-BF9H629b.js";import"./types-CuouPOH9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B6ecnPoX.js";import"./index-B1I4JYMt.js";import"./index-BgHyqKbf.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-I1DhdpQj.js";import"./index-DHILt8A8.js";import"./fillDefinitions-C4EKro_k.js";import"./CartesianChart-clapyJz8.js";import"./chartDataContext-NkinOLo6.js";import"./CategoricalChart-BNX_4yzd.js";import"./Symbols-DozNVu49.js";import"./symbol-Dtrbk_4t.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DNRmoPCl.js";import"./uniqBy-BKBx2lGT.js";import"./iteratee-DbNTRSMO.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Brzb6BmP.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B6G-BIdG.js";import"./useAnimationId-3zORUpbE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CoDkLHPZ.js";import"./tooltipContext-moIMANfB.js";import"./ErrorBarContext-DcUzibLm.js";import"./activeStyles-DAi2um31.js";import"./SetGraphicalItem-D5kETFZy.js";import"./getZIndexFromUnknown-CxsH_gCX.js";import"./useEffectiveDataKey-DF_6F6w4.js";import"./useZoomAwareAnimation-zO9XGZHR.js";import"./omit-B4BczW2L.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
