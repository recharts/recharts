import{r as f,R as e}from"./iframe-ClcNgFTC.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Cb9SiR9o.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D233-VNj.js";import{C as k}from"./ComposedChart-DjPDYPxP.js";import{X as K}from"./XAxis-BdgpSgOJ.js";import{L as v}from"./Legend-98iK7EH_.js";import{B as a}from"./Bar-CeO0OUlv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CKCRfi8N.js";import"./get-DkFe6FfX.js";import"./Label-CXVJS4Fl.js";import"./Text-CDlRKyU_.js";import"./ZIndexLayer-BlhjkUD_.js";import"./index-DvFSo5ex.js";import"./index-BzE-vFwU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BZaznLRW.js";import"./redux-toolkit.esm-qbKRCG9A.js";import"./axisSelectors-zxMaK5W6.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-COF5z_t7.js";import"./tags-1ets24TJ.js";import"./Layer-CatI_X8K.js";import"./types-BVUn1IMf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CXmbDB1A.js";import"./index-CBHX-s7o.js";import"./index-CdbA7dA8.js";import"./RechartsWrapper-Bl6Lkyte.js";import"./index-Dg-K2FGP.js";import"./fillDefinitions-BEWpEGBq.js";import"./CartesianChart-N_KtqU3o.js";import"./chartDataContext-B2QIWOHQ.js";import"./CategoricalChart-C2Cb2kLj.js";import"./Symbols-CACwGWvj.js";import"./symbol-CpI2OFMx.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BVXJ88qW.js";import"./Rectangle-C8R1K0Aw.js";import"./useAnimationId-CFCIrllZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-JkULlDZa.js";import"./tooltipContext-BfnF-n-N.js";import"./ErrorBarContext-DcAeh2Hu.js";import"./activeStyles-BxjK7hs-.js";import"./SetGraphicalItem-ClT7COTO.js";import"./getZIndexFromUnknown-CMXUEYKc.js";import"./useEffectiveDataKey-BnQ73eu9.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
