import{r as f,R as e}from"./iframe-DyFetW5w.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BU9brIbF.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Ddc6C3q0.js";import{C as k}from"./ComposedChart-OKxZ65Mm.js";import{X as K}from"./XAxis-2VtJb8pP.js";import{L as v}from"./Legend-CN0TZ7qp.js";import{B as a}from"./Bar-BLopZoai.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRCJV1q.js";import"./get-DkFe6FfX.js";import"./Label-DLByBd9m.js";import"./Text-B6qlCO7O.js";import"./ZIndexLayer-DrJMaxo1.js";import"./index-BQ3Rz-tG.js";import"./index-BvtZ_X-6.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BHm-uozl.js";import"./redux-toolkit.esm-B1IpTwdU.js";import"./axisSelectors-B0_5qVWY.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BmUBhi8Y.js";import"./tags-1ets24TJ.js";import"./Layer-CPamdrbh.js";import"./types-D9nOFvk5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bp82PSWx.js";import"./index-Cfz7Gbn2.js";import"./index-Cb8suMd7.js";import"./RechartsWrapper-BvSwpmqt.js";import"./index-DFBoAGe5.js";import"./fillDefinitions-DE_A2Ax9.js";import"./CartesianChart-Dz_TJMaw.js";import"./chartDataContext-Cznh_SgX.js";import"./CategoricalChart-Dpx4AEX7.js";import"./Symbols-C3UFJadN.js";import"./symbol-BowC6ugy.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BwPkk0U4.js";import"./Rectangle-Xfkv4XB0.js";import"./useAnimationId-ygHi6mF3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BYuE45s0.js";import"./tooltipContext-DUZu0uWu.js";import"./ErrorBarContext-St-dJY5v.js";import"./activeStyles-7VSGqtIQ.js";import"./SetGraphicalItem-XUjEkQZI.js";import"./getZIndexFromUnknown-Dad9UJKB.js";import"./useEffectiveDataKey-BINaR3Xe.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
