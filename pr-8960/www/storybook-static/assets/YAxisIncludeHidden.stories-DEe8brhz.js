import{r as f,R as e}from"./iframe-DjEsjjeD.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DrwgToh-.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BUN22SHM.js";import{C as k}from"./ComposedChart-RKedjzIF.js";import{X as K}from"./XAxis-DrBOxCES.js";import{L as v}from"./Legend-Dx1ItXHM.js";import{B as a}from"./Bar-Ciywf-7X.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-By7U30fT.js";import"./get-DkFe6FfX.js";import"./Label-CpPUBAdY.js";import"./Text-C7USCPSF.js";import"./ZIndexLayer-DEaP-Hlr.js";import"./index-51nmizKt.js";import"./index-CJ4Ofh12.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-D0pbKgUB.js";import"./redux-toolkit.esm-DGkSKs_N.js";import"./zoomAnimationRegistry-ClUZOoCR.js";import"./renderedTicksSlice-D8hDfe74.js";import"./index-CMN38QhF.js";import"./index-C2lj20R4.js";import"./axisSelectors-DX_YMat_.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DNSV1HQW.js";import"./tags-1ets24TJ.js";import"./Layer-CmKqPBI7.js";import"./types-DkM8krWp.js";import"./getTicks-BLh4-UMa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BmoaZIPh.js";import"./index-_eoJPofn.js";import"./fillDefinitions-1_vbh9cH.js";import"./CartesianChart-QXeQMyHb.js";import"./chartDataContext-C8ZKTd_y.js";import"./CategoricalChart-fvQthSBq.js";import"./Symbols-BAgpewd6.js";import"./symbol-CbTAEUJ6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-TjUZ-xNO.js";import"./Rectangle-yNf9xGmb.js";import"./useAnimationId-DtKP4ECr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C_VGqoip.js";import"./tooltipContext-NK1Ip3GE.js";import"./ErrorBarContext-DHqaMNb9.js";import"./activeRowSelectors-2PaIKXJb.js";import"./activeStyles-BEBYnh03.js";import"./SetGraphicalItem-DnX7t-On.js";import"./getZIndexFromUnknown-C-yvHYMJ.js";import"./useEffectiveDataKey-V_O3tiSR.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
