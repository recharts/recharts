import{r as f,R as e}from"./iframe-BVZQhDQb.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-ChnKI8H8.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CvPFV0rE.js";import{C as k}from"./ComposedChart-_MlffmOe.js";import{X as K}from"./XAxis-CxqEoUs4.js";import{L as v}from"./Legend-CGu4iy2N.js";import{B as a}from"./Bar-CIz1iPDu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMNI2eS.js";import"./get-cmkoey9f.js";import"./Label-DGHJNstg.js";import"./Text-us7rHdD6.js";import"./ZIndexLayer-Cuw0A80Z.js";import"./index-Z6N3ZeQa.js";import"./index-fpB_VrVG.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CFBvK-jd.js";import"./redux-toolkit.esm-G7AA5-HZ.js";import"./axisSelectors-C4CRZ3K2.js";import"./diverging-DoHiRESg.js";import"./CartesianAxis-D40kW6wB.js";import"./Layer-BGZuzTlK.js";import"./types-BvnuYHtS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CiDT9x5W.js";import"./index-D3f-t57o.js";import"./index-CQCfwvvM.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-ChWnDyRW.js";import"./index-Dzg4iVTy.js";import"./fillDefinitions-BqkedMrU.js";import"./CartesianChart-Cn2kve4d.js";import"./chartDataContext-Cb6rHOKi.js";import"./CategoricalChart-BvORztFy.js";import"./Symbols-DLHLz281.js";import"./symbol-CnPuIh6W.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dby5CKyW.js";import"./uniqBy-Lcb6kwOB.js";import"./iteratee-Bwhr6qmM.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-DR0xnuIu.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DYvew1M6.js";import"./useAnimationId-BDIrplxq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-U11X9-O8.js";import"./tooltipContext-B_Ox_1ct.js";import"./ErrorBarContext-bBn0NzwS.js";import"./activeStyles-1Veyb6Gh.js";import"./SetGraphicalItem-D9-QUsd-.js";import"./getZIndexFromUnknown-BO045fSS.js";import"./useEffectiveDataKey-CSWAQicP.js";import"./useZoomAwareAnimation-1kPjf9aD.js";import"./omit-CPOsOxY8.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
