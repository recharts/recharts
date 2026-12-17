import{r as f,R as e}from"./iframe-P8ovW-_7.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DAFuV79q.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-mKppo-OL.js";import{C as k}from"./ComposedChart-DNROcSsp.js";import{X as K}from"./XAxis-DUPr5x5Q.js";import{L as v}from"./Legend-BdnLZE-t.js";import{B as a}from"./Bar-DlSJzRAN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dkz5wpj6.js";import"./get-DkFe6FfX.js";import"./Label-efrstdxO.js";import"./Text-D_PTffIw.js";import"./ZIndexLayer-Cr0fNRdm.js";import"./index-CodwTNbe.js";import"./index-x7ax77-B.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BoWy9YW3.js";import"./redux-toolkit.esm-DR4kJMNV.js";import"./axisSelectors-C0BNGVLs.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C1UUB0s3.js";import"./tags-1ets24TJ.js";import"./Layer-BKBohMe5.js";import"./types-ChVOpep4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D4rKNl5g.js";import"./index-Ch9uENXO.js";import"./index-CN0znjB6.js";import"./RechartsWrapper-DUP1gual.js";import"./index-B3VeuVSS.js";import"./fillDefinitions-v8udK-mX.js";import"./CartesianChart-DLAVGbek.js";import"./chartDataContext-CAAsOZyQ.js";import"./CategoricalChart-Dou6nFdI.js";import"./Symbols-9xSJn1_v.js";import"./symbol-Ckrif7dd.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-fSTlXJHJ.js";import"./Rectangle-DrdrQ44-.js";import"./useAnimationId-D0XDwsB0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-bWKfjmYB.js";import"./tooltipContext-DEFROwas.js";import"./ErrorBarContext-BcNzdga2.js";import"./activeStyles-Btme3yUx.js";import"./SetGraphicalItem-BmHnZ3PX.js";import"./getZIndexFromUnknown-D9PZgetK.js";import"./useEffectiveDataKey-B6Y2-BiT.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
