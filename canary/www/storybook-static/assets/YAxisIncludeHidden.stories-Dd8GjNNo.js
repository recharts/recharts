import{r as f,R as e}from"./iframe-DuGtMXo8.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BJvltq4_.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-7YlMwvJ_.js";import{C as k}from"./ComposedChart-Dl8Aculc.js";import{X as K}from"./XAxis-DgezNN4C.js";import{L as v}from"./Legend-CZeHyKZ7.js";import{B as a}from"./Bar-CktNb7K_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bc9ZY2UG.js";import"./get-DkFe6FfX.js";import"./Label-DFYFvgCA.js";import"./Text-Cx-gqgg0.js";import"./ZIndexLayer-D_u4lgi8.js";import"./index-DRPugDud.js";import"./index-D0pVnLPm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_2f1joXy.js";import"./redux-toolkit.esm-27tDgvDs.js";import"./axisSelectors-EvKyCabM.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B0ausRGB.js";import"./tags-1ets24TJ.js";import"./Layer-Bc4rQnea.js";import"./types-B2WQ77Fl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CY4mB3sa.js";import"./index-DLeuxAqO.js";import"./index-Bo72gMnF.js";import"./RechartsWrapper-BJBUEv6C.js";import"./index-Dl9HgCjp.js";import"./fillDefinitions-BQ5RDFc9.js";import"./CartesianChart-CwuBP1_E.js";import"./chartDataContext-COiWtvxX.js";import"./CategoricalChart-D_2iADmF.js";import"./Symbols-DcQq37iA.js";import"./symbol-E3fprlUo.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-i_TLo9ST.js";import"./Rectangle-CNEk9a82.js";import"./useAnimationId-lnGfYU21.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-lB23GbPH.js";import"./tooltipContext-C1S2cOM6.js";import"./ErrorBarContext-cwLCBHom.js";import"./activeStyles-BhY1i0AX.js";import"./SetGraphicalItem-8nGItig0.js";import"./getZIndexFromUnknown-gakams-9.js";import"./useEffectiveDataKey-DUbqpPFJ.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
