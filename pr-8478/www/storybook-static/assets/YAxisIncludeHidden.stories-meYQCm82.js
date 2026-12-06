import{r as f,R as e}from"./iframe-DrcbmmTE.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-5_rSTIbf.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C4kRHFcQ.js";import{C as k}from"./ComposedChart-DLBw4Pyi.js";import{X as K}from"./XAxis-CpmgTk3e.js";import{L as v}from"./Legend-BtozJztX.js";import{B as a}from"./Bar-CvXRtNPv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Q0u-Ht.js";import"./get-cmkoey9f.js";import"./Label-DSDvQFpU.js";import"./Text-Co_Op4vO.js";import"./ZIndexLayer-L6-zwPBi.js";import"./index-B8ocX0Wf.js";import"./index-Goh0PaS4.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BqvmbRvk.js";import"./redux-toolkit.esm-BCFP0bhf.js";import"./axisSelectors-BLw8Datj.js";import"./diverging-BTVZPC3r.js";import"./CartesianAxis-Dzxmk6rQ.js";import"./Layer-BIJsBAse.js";import"./types-fx08zSWR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bnr3CHR6.js";import"./index-Ti_jeQTa.js";import"./index-D36iL68d.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DH4O18rG.js";import"./index-D-h4gSdr.js";import"./fillDefinitions-BZdRTsNK.js";import"./CartesianChart-B4lCh_oA.js";import"./chartDataContext-BHgbNbYK.js";import"./CategoricalChart-Ck_2Qlg9.js";import"./Symbols-bYHIcoW5.js";import"./symbol-D__c1r_d.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CmrYc0kg.js";import"./uniqBy-C1igHVfV.js";import"./iteratee-Ky8xTyXb.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CBj08ON9.js";import"./Rectangle-BSwYebsg.js";import"./useAnimationId-_1KK6CaT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BC6MgN-Y.js";import"./tooltipContext-BGnpIRoy.js";import"./ErrorBarContext-Cf0wYsiW.js";import"./activeStyles-DYMCMEAV.js";import"./SetGraphicalItem-D7h4Jr8f.js";import"./getZIndexFromUnknown-B38Z8IH3.js";import"./useEffectiveDataKey-BBIokee7.js";import"./useZoomAwareAnimation-2yGQc4MY.js";import"./omit-BnerKwB_.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
