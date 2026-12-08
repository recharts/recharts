import{r as f,R as e}from"./iframe-CGs80pCS.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CZaMvbP8.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DEyeiDMi.js";import{C as k}from"./ComposedChart-BZBFZTS5.js";import{X as K}from"./XAxis-CSl9URwm.js";import{L as v}from"./Legend-DM09N3SM.js";import{B as a}from"./Bar-DeJvWnXz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-swxVbM46.js";import"./get-cmkoey9f.js";import"./Label-BpPoOZgK.js";import"./Text-CEUpqOog.js";import"./ZIndexLayer-DKL_NVIm.js";import"./index-BtDHKgZB.js";import"./index-CvRUdXvH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DKl4gruQ.js";import"./redux-toolkit.esm-CDjQbCRi.js";import"./axisSelectors-DJCFMj8s.js";import"./diverging-BohpNmMC.js";import"./CartesianAxis-42gomfHr.js";import"./Layer-DEw5ZKEv.js";import"./types-BH2OR6Ix.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CTtSFtfd.js";import"./index-BuRYu_Fl.js";import"./index-BUv11hwR.js";import"./RechartsWrapper-BIGuByqD.js";import"./index-C0v2GYE6.js";import"./fillDefinitions-qROIicZH.js";import"./CartesianChart-rPxH_WTd.js";import"./chartDataContext-lb52kDsO.js";import"./CategoricalChart-B5XVdtyH.js";import"./Symbols-DAn-2NDT.js";import"./symbol-DtqeRBwF.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-ByNBm4sm.js";import"./uniqBy-Co2CXFsi.js";import"./iteratee-DlWdZSBQ.js";import"./isArguments-DtOz2lZU.js";import"./dataEntryStyles-C7RTP3VC.js";import"./Rectangle-ZWu6rvSW.js";import"./useAnimationId-D-47MHs4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Ck5sLF94.js";import"./tooltipContext-DHQQZQpW.js";import"./ErrorBarContext-9wKp8w6X.js";import"./activeStyles-DLwuS5s5.js";import"./SetGraphicalItem-DBc8ut8w.js";import"./getZIndexFromUnknown-JOcoqFge.js";import"./useEffectiveDataKey-BWsFaNIW.js";import"./useZoomAwareAnimation-Bt821auy.js";import"./omit-Cq9z6T0W.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
