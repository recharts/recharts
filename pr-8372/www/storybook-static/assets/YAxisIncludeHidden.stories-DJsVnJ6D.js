import{r as f,R as e}from"./iframe-BX2ZD4mp.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BU9PATHF.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BN_gi9xu.js";import{C as k}from"./ComposedChart-LV9K_67P.js";import{X as K}from"./XAxis-AmWBgLB1.js";import{L as v}from"./Legend-CRqim3Z7.js";import{B as a}from"./Bar-DIkax8RR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckl2gF3b.js";import"./get-cmkoey9f.js";import"./Label-BWPuvbdi.js";import"./Text-CkBQQ9Kt.js";import"./ZIndexLayer-bYmQLB8R.js";import"./index-C47SkiGv.js";import"./index-hYho0v__.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B5kAouOf.js";import"./redux-toolkit.esm-C9HE3hkZ.js";import"./axisSelectors-CsQZrfvO.js";import"./diverging-D-s8eyQz.js";import"./CartesianAxis-Cc1rPqN_.js";import"./Layer-DxbfBdLE.js";import"./types-l7yq1VH0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBQCfy28.js";import"./index-IPKqMXHS.js";import"./index-BMcMwIld.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CMQCIS6y.js";import"./index-OagmzZf1.js";import"./fillDefinitions-ohKfjuOk.js";import"./CartesianChart-DveLmlw2.js";import"./chartDataContext-hFWYaYXT.js";import"./CategoricalChart-Bpvhs88v.js";import"./Symbols-DDMwFGVT.js";import"./symbol-CVo0cdSP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CqmiDJKS.js";import"./uniqBy-UzWOPNRT.js";import"./iteratee-CL3BYdNt.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-DN-Vy3P0.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-TsvmTFQ6.js";import"./useAnimationId-DO_e1tEN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-j8mKaFGe.js";import"./tooltipContext-Bj0WMca4.js";import"./ErrorBarContext-z39xy89E.js";import"./activeStyles-DC-ctnWv.js";import"./SetGraphicalItem-7po3ahPB.js";import"./getZIndexFromUnknown-COeHU8K_.js";import"./useEffectiveDataKey-c90hFtLc.js";import"./useZoomAwareAnimation-DwbjZ91O.js";import"./omit-u0o2aEWV.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
