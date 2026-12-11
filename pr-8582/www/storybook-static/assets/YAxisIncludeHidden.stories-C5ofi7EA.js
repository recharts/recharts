import{r as f,R as e}from"./iframe-D8-NoLfA.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-6JxQn51X.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D4UYHgTK.js";import{C as k}from"./ComposedChart-CFBD4ikw.js";import{X as K}from"./XAxis-B5nJnFsU.js";import{L as v}from"./Legend-DiLp5XBo.js";import{B as a}from"./Bar-WiB0xJ8M.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPQNM_lT.js";import"./get-DkFe6FfX.js";import"./Label-GSNzgST3.js";import"./Text-Bot-ypy3.js";import"./ZIndexLayer-C2cgjmhu.js";import"./index-CKP0M0WH.js";import"./index-BMEe_Jbl.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bz-ZjeEH.js";import"./redux-toolkit.esm-Bh6FWz6K.js";import"./axisSelectors-v64iLs1f.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CxAQQbqB.js";import"./tags-1ets24TJ.js";import"./Layer-DlLwf0vl.js";import"./types-DdtgXTNE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DykF-zBD.js";import"./index-CSH26sAu.js";import"./index-Dd1ew0UR.js";import"./RechartsWrapper-t6vWDGyW.js";import"./index-JGaH97ss.js";import"./fillDefinitions-EJ1t1JN2.js";import"./CartesianChart-BmbO6eiD.js";import"./chartDataContext-TZ7X9j7T.js";import"./CategoricalChart-D_EBsSjI.js";import"./Symbols-T84HC9R2.js";import"./symbol-CIj8Ws36.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D7gcyEx8.js";import"./Rectangle-4MysyZ6j.js";import"./useAnimationId-Cs7BJOBV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bgzg-bZl.js";import"./tooltipContext-BGH27pKx.js";import"./ErrorBarContext-DtThOKDI.js";import"./activeStyles-BymAE98Y.js";import"./SetGraphicalItem-BaBdCUUX.js";import"./getZIndexFromUnknown-CFXZUjO5.js";import"./useEffectiveDataKey-pBdSpckq.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
