import{r as f,R as e}from"./iframe-BrwD7VL1.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DQR5-Dbl.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dkz3RPra.js";import{C as k}from"./ComposedChart-DtLkBira.js";import{X as K}from"./XAxis-TRmuG0in.js";import{L as v}from"./Legend-78qFmKjm.js";import{B as a}from"./Bar-BjVL0pTy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DyQuPILk.js";import"./get-DkFe6FfX.js";import"./Label-jUeoTtnK.js";import"./Text-fWyIcJ8J.js";import"./ZIndexLayer-BUugYgxK.js";import"./index-DIgbYwKr.js";import"./index-Bkqy16mo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BSYneAdR.js";import"./redux-toolkit.esm-BpJZFBiT.js";import"./axisSelectors-Cpa_5CxL.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CNOlGigt.js";import"./tags-1ets24TJ.js";import"./Layer-BkVkphAn.js";import"./types-BJSyXHC3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D2ORdcs2.js";import"./index-i0ek6Yyo.js";import"./index-CR6mh7lb.js";import"./RechartsWrapper-DGJ02D2k.js";import"./index-Bc_IVlzG.js";import"./fillDefinitions-Cz8-52ry.js";import"./CartesianChart-BY6P6BiS.js";import"./chartDataContext-Cy89RyWe.js";import"./CategoricalChart-Ddt3TwNk.js";import"./Symbols-SOy5Sc-9.js";import"./symbol-DvCRCiu7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CKgIBWNo.js";import"./Rectangle-C_Ypj2KO.js";import"./useAnimationId-CuQ2xbby.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CHHJ7zd6.js";import"./tooltipContext-Bvdta87j.js";import"./ErrorBarContext-JFTRC5eo.js";import"./activeStyles-ClpXEgh1.js";import"./SetGraphicalItem-C3mOrhy9.js";import"./getZIndexFromUnknown-TIggCPUs.js";import"./useEffectiveDataKey-l7mRhUz5.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
