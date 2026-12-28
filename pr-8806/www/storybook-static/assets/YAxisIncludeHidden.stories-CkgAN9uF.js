import{r as f,R as e}from"./iframe-B2HJRddD.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DoVP4P03.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BaUi1N5-.js";import{C as k}from"./ComposedChart-CP7XWQ6j.js";import{X as K}from"./XAxis-Cf11qEV7.js";import{L as v}from"./Legend-Cqlz_rr7.js";import{B as a}from"./Bar-CFvV3HmC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BS3ZAdix.js";import"./get-DkFe6FfX.js";import"./Label-CWY2AxTa.js";import"./Text-C-LL-jo3.js";import"./ZIndexLayer-CS0glqdE.js";import"./index-CseYzCRu.js";import"./index-D-m82wu1.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BR2qIgvI.js";import"./redux-toolkit.esm-C7x_AV8W.js";import"./zoomAnimationRegistry-B6uDAL3A.js";import"./renderedTicksSlice-BF-iAQRM.js";import"./index-DFYGoxIb.js";import"./index-BVy85YJh.js";import"./axisSelectors-CYfWtbxo.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BTDKKWJR.js";import"./tags-1ets24TJ.js";import"./Layer-CuyqkztB.js";import"./types-BBa64_5b.js";import"./getTicks-B3Uyjiqj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CVNXst8d.js";import"./index-BnPLln7N.js";import"./fillDefinitions-BObgRjHo.js";import"./CartesianChart-BsiGU-Nt.js";import"./chartDataContext-BjuNNiYj.js";import"./CategoricalChart-BG80yA2q.js";import"./Symbols-BQZ7jrZF.js";import"./symbol-C7q6345V.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bq4YsdUc.js";import"./Rectangle-CHOqkIUz.js";import"./useAnimationId-BXhMw-h2.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CtXZC9FN.js";import"./tooltipContext-C8UNn6Kr.js";import"./ErrorBarContext-Bn7QRHyp.js";import"./activeRowSelectors-CFEEeJje.js";import"./activeStyles-CQ6_CYjI.js";import"./SetGraphicalItem-BF6VcePp.js";import"./getZIndexFromUnknown-CS-PhqHA.js";import"./useEffectiveDataKey-B7PWYqvQ.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
