import{r as f,R as e}from"./iframe-DxueFOGf.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CynHH8rn.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cc4PJ5PC.js";import{C as k}from"./ComposedChart-DPNOStYJ.js";import{X as K}from"./XAxis-BeYUpTIk.js";import{L as v}from"./Legend-E5hJPeHf.js";import{B as a}from"./Bar-C5gHs-K3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dGTS_NM8.js";import"./get-DkFe6FfX.js";import"./Label-Cur1ZNyz.js";import"./Text-CuCkdQbw.js";import"./ZIndexLayer-E_NshR2F.js";import"./index-BhOW4VvA.js";import"./index-DwtifDJV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D4n0Qded.js";import"./redux-toolkit.esm-B3vjW9_r.js";import"./axisSelectors-BfqgbZix.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DG5AnAAx.js";import"./tags-1ets24TJ.js";import"./Layer-BMeBsdHd.js";import"./types-8zdsZkSA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Buzp1Ywv.js";import"./index-dDUsBNMm.js";import"./index-CwVGQ3OD.js";import"./RechartsWrapper-C0AqXh33.js";import"./index-Zwpjsjb3.js";import"./fillDefinitions-qX0j1OWM.js";import"./CartesianChart-DB7WY-Tf.js";import"./chartDataContext-w8EGld68.js";import"./CategoricalChart-M7bVg0ey.js";import"./Symbols-D_-_WP7E.js";import"./symbol-C9C84BGk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BwQmeYJb.js";import"./Rectangle-DkR7bwQl.js";import"./useAnimationId-DS28wYtT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-817KIXNs.js";import"./tooltipContext-CX8MnYTD.js";import"./ErrorBarContext-08N6Cu9c.js";import"./activeStyles-C-rP0oA5.js";import"./SetGraphicalItem-CZLa_QK8.js";import"./getZIndexFromUnknown-DLD0R8Gn.js";import"./useEffectiveDataKey-UoSNt5Vy.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
