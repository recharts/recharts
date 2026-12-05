import{r as f,R as e}from"./iframe-CR_mcCfX.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-C0s_3pLA.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dhwc0Z2w.js";import{C as k}from"./ComposedChart-qTEEY_xq.js";import{X as K}from"./XAxis-CFAagNe3.js";import{L as v}from"./Legend-C9XhPgaM.js";import{B as a}from"./Bar-C5bTHlMz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C671DHTY.js";import"./get-cmkoey9f.js";import"./Label-CJboekBr.js";import"./Text-KuYHcGmU.js";import"./ZIndexLayer-ClKWA6Le.js";import"./index-DUc49uKa.js";import"./index-CqntDMgy.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D60fwHvH.js";import"./redux-toolkit.esm-Chotl_Iu.js";import"./axisSelectors-CcjoELCa.js";import"./diverging-DU15QziJ.js";import"./CartesianAxis-BwLKRNBp.js";import"./Layer-CRIJ0DFL.js";import"./types-CcYFXYXb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DTnkwMNf.js";import"./index-DqjZ011Z.js";import"./index-DKvRy9jC.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D3_sYcZy.js";import"./index-CzVEv2px.js";import"./fillDefinitions-C1lR_GlI.js";import"./CartesianChart-BJLGOx_5.js";import"./chartDataContext-CfQarzpj.js";import"./CategoricalChart-3xpfRX9h.js";import"./Symbols-Bw1GCRX-.js";import"./symbol-7NLt7Jde.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BpXkTL92.js";import"./uniqBy-HPRKW2FK.js";import"./iteratee-B9cWmnpE.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Dflowiem.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-D9QMFB8I.js";import"./useAnimationId-BdxUM0ee.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BC7IwFq7.js";import"./tooltipContext-SH_UfU41.js";import"./ErrorBarContext-B7_eABe4.js";import"./activeStyles-B8X_yZn6.js";import"./SetGraphicalItem-D2joIyjr.js";import"./getZIndexFromUnknown-BaElXqli.js";import"./useEffectiveDataKey-Ciy6JbEL.js";import"./useZoomAwareAnimation-BZUQw5PE.js";import"./omit-C_SIeGHS.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
