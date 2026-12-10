import{r as f,R as e}from"./iframe-SI6OK17z.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-B7AoDd9I.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C5vO6j7h.js";import{C as k}from"./ComposedChart-Dh4URUYs.js";import{X as K}from"./XAxis-CdUkcYh_.js";import{L as v}from"./Legend-NnVlUdBS.js";import{B as a}from"./Bar-Dy7mhU_T.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8EImc53.js";import"./get-DkFe6FfX.js";import"./Label-BSn6NbXE.js";import"./Text-DUndA7Po.js";import"./ZIndexLayer-Mu3s3HEA.js";import"./index-CiIRfRMm.js";import"./index-BPcUfEAH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-H3IMkFGw.js";import"./redux-toolkit.esm-bLurMUnR.js";import"./axisSelectors-CIVBtSZt.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DGXUXju5.js";import"./tags-1ets24TJ.js";import"./Layer-Gn-BqzN7.js";import"./types-Dyn2Ojds.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DBuKAXq9.js";import"./index-BQh87tu9.js";import"./index-B-4tcktX.js";import"./RechartsWrapper-DyLoLkfd.js";import"./index-BeOmOFAh.js";import"./fillDefinitions-xqiiluf-.js";import"./CartesianChart-BWzL4vE_.js";import"./chartDataContext-D6zySURf.js";import"./CategoricalChart-BXfDzHRb.js";import"./Symbols-BUmrLwIz.js";import"./symbol-BKoYMP0P.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BDr1e9Zn.js";import"./Rectangle-DOMOCFte.js";import"./useAnimationId-D_Ffhzqi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BOGsmKiY.js";import"./tooltipContext-C7wv9pWP.js";import"./ErrorBarContext-C6YvrWrX.js";import"./activeStyles-Dyt8fYor.js";import"./SetGraphicalItem-Bba5jOSH.js";import"./getZIndexFromUnknown--zabZS3G.js";import"./useEffectiveDataKey-BgpsuqhJ.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
