import{r as f,R as e}from"./iframe-BAEdY-UB.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DX4pgh1O.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CEDOkPPZ.js";import{C as k}from"./ComposedChart-DNmsZsI_.js";import{X as K}from"./XAxis-C9ZwEMKN.js";import{L as v}from"./Legend-DXt64HOT.js";import{B as a}from"./Bar-DIb1M4VG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-20xA80er.js";import"./get-DkFe6FfX.js";import"./Label-GMmpwBsH.js";import"./Text-uykBUvNg.js";import"./ZIndexLayer-bmBFPXSo.js";import"./index-C-VClllc.js";import"./index-Dkxh3UPc.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BzYcvrR9.js";import"./redux-toolkit.esm-I56mrx0Y.js";import"./axisSelectors-CbO8QMxl.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CobFRwgc.js";import"./tags-1ets24TJ.js";import"./Layer-VosZ5swt.js";import"./types-IWSV7bPH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DsHYbH00.js";import"./index-DK2LWjxp.js";import"./index-DCFln26a.js";import"./RechartsWrapper-B28CHJLe.js";import"./index-DFgTYTsf.js";import"./fillDefinitions-_YsnRtdK.js";import"./CartesianChart-DuCkXIFL.js";import"./chartDataContext-BX2fpsZF.js";import"./CategoricalChart-1APGZb1y.js";import"./Symbols-BR_p2Zmb.js";import"./symbol-8u8v2_wE.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C4CCoXBA.js";import"./Rectangle-BC_VxA2e.js";import"./useAnimationId-Dc2-r9ta.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-W58So4Bm.js";import"./tooltipContext-C1h08hKe.js";import"./ErrorBarContext-o8ks4Ty_.js";import"./activeStyles-DMH_0hNp.js";import"./SetGraphicalItem-Dg7NWyxH.js";import"./getZIndexFromUnknown-BJKehuX_.js";import"./useEffectiveDataKey-C0A5jIIW.js";import"./zoomAnimationRegistry-CkEfY7eA.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
