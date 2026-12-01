import{r as f,R as e}from"./iframe-E7CPHPzi.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DKjcMIYt.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D33mr6wa.js";import{C as k}from"./ComposedChart-CG7IGXQ9.js";import{X as K}from"./XAxis-CW0sap9A.js";import{L as v}from"./Legend-DflQlOSV.js";import{B as a}from"./Bar-3kf1kvj4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BY-4rdQu.js";import"./get-cmkoey9f.js";import"./Label-I0u_bH3p.js";import"./Text-CQn60lMg.js";import"./ZIndexLayer-B_A6_mzS.js";import"./index-Mc2R2vQ0.js";import"./index-eSHdMtDd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-ba8MXh5w.js";import"./redux-toolkit.esm-BsKrRe0Y.js";import"./axisSelectors-kh6NpiQf.js";import"./diverging-B00-9rTI.js";import"./CartesianAxis-DLDVjEHT.js";import"./Layer-DRsF9OJ4.js";import"./types-Bh_xuzQz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BN7yMAMp.js";import"./index-Ersdtiir.js";import"./index-DaT_dwJ0.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BfPIHLsp.js";import"./index-C8AzqKgz.js";import"./fillDefinitions-CySmHl0X.js";import"./CartesianChart-CmJms_m0.js";import"./chartDataContext-DJQsZZKn.js";import"./CategoricalChart-g-v2f5xc.js";import"./Symbols-BoHi-78h.js";import"./symbol-Dj-f3OIN.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-iFaijQw0.js";import"./uniqBy-CkYi8waI.js";import"./iteratee-G8MuyFOC.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Bks_dNSd.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B-i8Vrak.js";import"./useAnimationId-Cd8whVDW.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DpnAluFx.js";import"./tooltipContext-EfClTMBY.js";import"./ErrorBarContext-D1OkKx2v.js";import"./activeStyles-CqqOrfUT.js";import"./SetGraphicalItem-vhEhcK7R.js";import"./getZIndexFromUnknown-CPAJOLO1.js";import"./useEffectiveDataKey-Bz9DT4DO.js";import"./useZoomAwareAnimation-Dl6s3NgS.js";import"./omit-DH36UH6J.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
