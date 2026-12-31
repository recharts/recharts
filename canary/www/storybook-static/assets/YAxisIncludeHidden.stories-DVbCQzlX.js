import{r as f,R as e}from"./iframe-DTfEeFto.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-C2Nmyrdm.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cg58obLu.js";import{C as k}from"./ComposedChart-C7mYLKOG.js";import{X as K}from"./XAxis-Cgg5d0C5.js";import{L as v}from"./Legend-L6ifoWod.js";import{B as a}from"./Bar-C2xVDadM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQy8XUn1.js";import"./get-DkFe6FfX.js";import"./Label-BE9uO_KR.js";import"./Text-BbWp-Dz1.js";import"./ZIndexLayer-DxZJWm-z.js";import"./index-CUNUsLQT.js";import"./index-gcdgHaA2.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-O-ppI94m.js";import"./redux-toolkit.esm-CT0s6WDP.js";import"./zoomAnimationRegistry-CbmQW6bh.js";import"./renderedTicksSlice-DWNqa6FP.js";import"./index-BgS77ON4.js";import"./index-Be0hkgwO.js";import"./axisSelectors-9xBTEbUf.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BhxLPPuz.js";import"./tags-1ets24TJ.js";import"./Layer-Bqy9erto.js";import"./types-BlJhfur3.js";import"./getTicks-TNNrF0sa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DYxjjx4V.js";import"./index-BGMOGEBk.js";import"./fillDefinitions-DMeigv86.js";import"./CartesianChart-CRda_dbL.js";import"./chartDataContext-CNX-5YIi.js";import"./CategoricalChart-nQRLx7mo.js";import"./Symbols-JPxVz4xq.js";import"./symbol-BerARNV5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DGL1kSzA.js";import"./Rectangle-VVbcYAZO.js";import"./useAnimationId-fW3QnV2t.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-lWO2HS4V.js";import"./tooltipContext-DuYbhi6Y.js";import"./ErrorBarContext-D-YfKugZ.js";import"./activeRowSelectors-CiHxbQBs.js";import"./activeStyles-BpODipD5.js";import"./SetGraphicalItem-Nd5hWh7W.js";import"./getZIndexFromUnknown-DIJ644G1.js";import"./useEffectiveDataKey-CPvKL9u8.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
