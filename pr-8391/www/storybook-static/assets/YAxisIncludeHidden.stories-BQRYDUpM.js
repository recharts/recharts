import{r as f,R as e}from"./iframe-DLdkDnCo.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-0ZMEJ-x-.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dkxmzuly.js";import{C as k}from"./ComposedChart-BDHVx-2C.js";import{X as K}from"./XAxis-DiMSl5Xr.js";import{L as v}from"./Legend-Ba_ElKst.js";import{B as a}from"./Bar-DRCzkTV2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-waWfWq.js";import"./get-cmkoey9f.js";import"./Label-BJDHvkpg.js";import"./Text-Ch06TSio.js";import"./ZIndexLayer-HC7k9Zo4.js";import"./index-C5h5c_0Q.js";import"./index-BAya1W3M.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-JOYQy9ew.js";import"./redux-toolkit.esm-CqYd7dE-.js";import"./axisSelectors--PkBx_9V.js";import"./diverging-DE8IlF0-.js";import"./CartesianAxis-O8_cpzUv.js";import"./Layer-BNobHra9.js";import"./types-Ck9_oUHR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CkKaQujs.js";import"./index-BFMZA2NY.js";import"./index-AMMkQQTt.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-svEf-cqP.js";import"./index-HO_UXn7o.js";import"./fillDefinitions-HZHSpTxS.js";import"./CartesianChart-igCvUYhL.js";import"./chartDataContext-GiBhSgwG.js";import"./CategoricalChart-D-XAn0iW.js";import"./Symbols-LOqBwCyL.js";import"./symbol-Cld_M3tj.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-8mmxBOsn.js";import"./uniqBy-Cn1g9Wt8.js";import"./iteratee-IWMBO_rT.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BamHPgQi.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B-IV2Ban.js";import"./useAnimationId-BX-KYjYl.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BKQhu6ya.js";import"./tooltipContext-DLtFnjpQ.js";import"./ErrorBarContext-CjTWPL8a.js";import"./activeStyles-DBnmA3U5.js";import"./SetGraphicalItem-CxQOfdKS.js";import"./getZIndexFromUnknown-9aStWjx_.js";import"./useEffectiveDataKey-DSw7KNlT.js";import"./useZoomAwareAnimation--mmaRD6B.js";import"./omit-CMR4tmES.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
