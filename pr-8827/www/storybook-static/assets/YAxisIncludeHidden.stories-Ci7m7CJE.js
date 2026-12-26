import{r as f,R as e}from"./iframe-DmYo39JO.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CNmV5H4J.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D7syRru4.js";import{C as k}from"./ComposedChart-Cc-6wrVX.js";import{X as K}from"./XAxis-QDIpI0jo.js";import{L as v}from"./Legend-tVEocEMo.js";import{B as a}from"./Bar-BX1pbgxY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BsypGlEG.js";import"./get-DkFe6FfX.js";import"./Label-WjQJDw3l.js";import"./Text-2aEYWJLL.js";import"./ZIndexLayer-C0LXS0id.js";import"./index-B0RsrL33.js";import"./index-CmK3nMU-.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CcZoeIfU.js";import"./redux-toolkit.esm-0ecgrPar.js";import"./axisSelectors-Dr4PZyqv.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BGMfsM3f.js";import"./tags-1ets24TJ.js";import"./Layer-BmaQEn9w.js";import"./types-C9e7SkeD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BvlTPc7F.js";import"./index-Cst1av9r.js";import"./index-be1_5ROi.js";import"./RechartsWrapper-D8yWmEQv.js";import"./index--nTNRQhH.js";import"./fillDefinitions-CR7kGSJ3.js";import"./CartesianChart-DN-ZmFVq.js";import"./chartDataContext-Xe4uQK0T.js";import"./CategoricalChart-Cje0VtHW.js";import"./Symbols-CH6q0IRX.js";import"./symbol-cyTzpLhE.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-UuwguCF1.js";import"./Rectangle-DIA5QTIb.js";import"./useAnimationId-BrM7ORE5.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BK1XwUN8.js";import"./tooltipContext-ZmHRkQ_s.js";import"./ErrorBarContext-CqbqEdXK.js";import"./activeStyles-_BUiwJNo.js";import"./SetGraphicalItem-B7r4SWHu.js";import"./getZIndexFromUnknown-CcnTGkOT.js";import"./useEffectiveDataKey-CGpmi_-N.js";import"./zoomAnimationRegistry-Cy6zrXMx.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
