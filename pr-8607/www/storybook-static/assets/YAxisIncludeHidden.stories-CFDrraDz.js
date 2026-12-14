import{r as f,R as e}from"./iframe-Bsiqf5L9.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CDBDFCVT.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BtFxdVVn.js";import{C as k}from"./ComposedChart-CJhLyP6r.js";import{X as K}from"./XAxis-BcndHFGD.js";import{L as v}from"./Legend-CYzLs6Jx.js";import{B as a}from"./Bar-Bn9rs_0x.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-RiLnAocm.js";import"./get-DkFe6FfX.js";import"./Label-B0UTO_3e.js";import"./Text-jggmhcwn.js";import"./ZIndexLayer-DyICkgf2.js";import"./index-Q9jHvu5G.js";import"./index-tuKCILw5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-mpL_KbA3.js";import"./redux-toolkit.esm-Dw1QhBQ3.js";import"./axisSelectors-CHOwGOcT.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DzyMJD6Y.js";import"./tags-1ets24TJ.js";import"./Layer-Dqt3Z0R9.js";import"./types-DGxwMWLN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-N2rXVHvr.js";import"./index-CzZoZ92C.js";import"./index-x54Nc6U7.js";import"./RechartsWrapper-VTogq3Nj.js";import"./index-BEz1md2d.js";import"./fillDefinitions-CkkvUX9g.js";import"./CartesianChart-CbgVOqbr.js";import"./chartDataContext-0BvD4f3N.js";import"./CategoricalChart-DdHs2k1L.js";import"./Symbols-CKsZkyti.js";import"./symbol-DAiPaYKw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BCzacjsc.js";import"./Rectangle-butS_t2J.js";import"./useAnimationId-CauM5rrq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CkphYTFA.js";import"./tooltipContext-BMa8BuWj.js";import"./ErrorBarContext-DWG1ku8A.js";import"./activeStyles-Bmyi1TBi.js";import"./SetGraphicalItem-B2OES0_V.js";import"./getZIndexFromUnknown-BiBbK1aa.js";import"./useEffectiveDataKey-CkhX-iCr.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
