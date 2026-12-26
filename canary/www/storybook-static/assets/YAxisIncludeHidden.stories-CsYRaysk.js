import{r as f,R as e}from"./iframe-CtKDf9gk.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-w4bVpzG-.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dc910ahe.js";import{C as k}from"./ComposedChart-C2FPNekg.js";import{X as K}from"./XAxis-DGBgS73Z.js";import{L as v}from"./Legend-Cr7qKDSP.js";import{B as a}from"./Bar--wSBwiPr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bxi_Erl9.js";import"./get-DkFe6FfX.js";import"./Label-DNlEYC3d.js";import"./Text-CmZn3p4y.js";import"./ZIndexLayer-DeL8uJDd.js";import"./index-C1QX9NCG.js";import"./index-Cw_nk4pS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DtdUqSXJ.js";import"./redux-toolkit.esm-BwCOsLkU.js";import"./axisSelectors-r6whePwW.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Csgn11wr.js";import"./tags-1ets24TJ.js";import"./Layer-CC40YXS2.js";import"./types-BOFysFyM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-AUUKkw4k.js";import"./index-Dg-WEc2u.js";import"./index-DvAZ-0xk.js";import"./RechartsWrapper-DHFI_VpD.js";import"./index-CPlbUzZW.js";import"./fillDefinitions-XtS08d0f.js";import"./CartesianChart-B-rI_RQh.js";import"./chartDataContext-BlWMGBQe.js";import"./CategoricalChart-Br1XjfS4.js";import"./Symbols-CydEQ2wF.js";import"./symbol-exh0EjHV.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-COd-jwJM.js";import"./Rectangle-B7rRdfup.js";import"./useAnimationId-aUZ3vA87.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CsLqfc8w.js";import"./tooltipContext-uKma-WyM.js";import"./ErrorBarContext-533rci1Z.js";import"./activeStyles-p66YbNbd.js";import"./SetGraphicalItem-fwPUAd15.js";import"./getZIndexFromUnknown-oYR62DrP.js";import"./useEffectiveDataKey-Crdl2isZ.js";import"./zoomAnimationRegistry-B2Zc8Co8.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
