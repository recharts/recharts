import{r as f,R as e}from"./iframe-CVP-6tjf.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-w_Z4vCl8.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C-FtamHp.js";import{C as k}from"./ComposedChart-CNb4Zm_c.js";import{X as K}from"./XAxis-BNE_O94A.js";import{L as v}from"./Legend-B3AFF3Bh.js";import{B as a}from"./Bar-CGf1jPdI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9H8fo_Vr.js";import"./get-cmkoey9f.js";import"./Label-Cl_sKhZn.js";import"./Text-CqwDzQI1.js";import"./ZIndexLayer-BDRsBXxF.js";import"./index-DmtiJJeX.js";import"./index-Bk2-HCqo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Db-tsPAa.js";import"./redux-toolkit.esm-CSznr2Ua.js";import"./axisSelectors-DkZeqBTp.js";import"./diverging-BCBcUY_9.js";import"./CartesianAxis-CAXeKkOm.js";import"./Layer-Bfe63ujy.js";import"./types-CH2cDhZe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BPtrZhZ0.js";import"./index-CuAou5di.js";import"./index-DZQiVcoK.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-7d20l7gF.js";import"./index-WbrQeOGs.js";import"./fillDefinitions-BTkoRvsO.js";import"./CartesianChart-dRmvHJt2.js";import"./chartDataContext-CH-0DVgG.js";import"./CategoricalChart-xNRKppkz.js";import"./Symbols-CZcvKRI2.js";import"./symbol-DUsJsR-F.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BWqno8HV.js";import"./uniqBy-CeoXMDsO.js";import"./iteratee-DAQc0dwB.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-D1P6y-JJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C1TBKI55.js";import"./useAnimationId-D5Z6cxAZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DdfwM2Sz.js";import"./tooltipContext-2iqFCq7r.js";import"./ErrorBarContext-gnADMTqr.js";import"./activeStyles-GtDn1h_z.js";import"./SetGraphicalItem-CZc-2uZH.js";import"./getZIndexFromUnknown-CpWjPcTV.js";import"./useEffectiveDataKey-CJwqBpWL.js";import"./useZoomAwareAnimation-Dwsc4pPC.js";import"./omit-DnureSJj.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
