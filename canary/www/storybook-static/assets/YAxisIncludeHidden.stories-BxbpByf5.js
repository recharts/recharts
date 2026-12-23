import{r as f,R as e}from"./iframe-LefvSoNK.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-An5689he.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C_nK-t-C.js";import{C as k}from"./ComposedChart-CNDUhNQ4.js";import{X as K}from"./XAxis-BGv9sX39.js";import{L as v}from"./Legend-rDm6mZtb.js";import{B as a}from"./Bar-bSqH8CW7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CO2rA0Bu.js";import"./get-DkFe6FfX.js";import"./Label-D-zbDj6P.js";import"./Text-D34iMlhp.js";import"./ZIndexLayer-Cy8qgqE6.js";import"./index-DCkvlVgU.js";import"./index-do7iuxFW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DVImMmtM.js";import"./redux-toolkit.esm-KZUeoIG1.js";import"./axisSelectors-vQPYgHzB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B9dX2m2I.js";import"./tags-1ets24TJ.js";import"./Layer-DDBMmhLz.js";import"./types-BFpcLIL8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dyv2GNu5.js";import"./index-CsH8D5PT.js";import"./index-B6XZGW2C.js";import"./RechartsWrapper-CevNS88N.js";import"./index-DuKIsmWz.js";import"./fillDefinitions-CuZEFoTO.js";import"./CartesianChart-DQq12C2v.js";import"./chartDataContext-DuOm4-xz.js";import"./CategoricalChart-BG0d4-ob.js";import"./Symbols-idX9kwTQ.js";import"./symbol-BMwC5gHz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C-Mh4Ty5.js";import"./Rectangle-CcmkGtge.js";import"./useAnimationId-B6I_vXTZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-7gVRKNFL.js";import"./tooltipContext-CPKbOfnz.js";import"./ErrorBarContext-CVtOHtty.js";import"./activeStyles-Dnwcirbi.js";import"./SetGraphicalItem-2drze97E.js";import"./getZIndexFromUnknown-BnBBsTz2.js";import"./useEffectiveDataKey-DO6sx1G0.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
