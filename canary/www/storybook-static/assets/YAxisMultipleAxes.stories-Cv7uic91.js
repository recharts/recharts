import{R as t}from"./iframe-DxueFOGf.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CynHH8rn.js";import{R as l}from"./zIndexSlice-Cc4PJ5PC.js";import{C as x}from"./ComposedChart-DPNOStYJ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C5gHs-K3.js";import{L as a}from"./Line-Dli0rYqW.js";import{X as c}from"./XAxis-BeYUpTIk.js";import{T as g}from"./Tooltip-DbY4Ndca.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dGTS_NM8.js";import"./get-DkFe6FfX.js";import"./Label-Cur1ZNyz.js";import"./Text-CuCkdQbw.js";import"./ZIndexLayer-E_NshR2F.js";import"./index-BhOW4VvA.js";import"./index-DwtifDJV.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D4n0Qded.js";import"./redux-toolkit.esm-B3vjW9_r.js";import"./axisSelectors-BfqgbZix.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DG5AnAAx.js";import"./tags-1ets24TJ.js";import"./Layer-BMeBsdHd.js";import"./types-8zdsZkSA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Buzp1Ywv.js";import"./index-dDUsBNMm.js";import"./index-CwVGQ3OD.js";import"./RechartsWrapper-C0AqXh33.js";import"./index-Zwpjsjb3.js";import"./fillDefinitions-qX0j1OWM.js";import"./CartesianChart-DB7WY-Tf.js";import"./chartDataContext-w8EGld68.js";import"./CategoricalChart-M7bVg0ey.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BwQmeYJb.js";import"./Rectangle-DkR7bwQl.js";import"./useAnimationId-DS28wYtT.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-817KIXNs.js";import"./tooltipContext-CX8MnYTD.js";import"./ErrorBarContext-08N6Cu9c.js";import"./activeStyles-C-rP0oA5.js";import"./SetGraphicalItem-CZLa_QK8.js";import"./getZIndexFromUnknown-DLD0R8Gn.js";import"./useEffectiveDataKey-UoSNt5Vy.js";import"./getRadiusAndStrokeWidthFromDot-Cc2OFww3.js";import"./Curve-BZoMxkIa.js";import"./step-CnV8SYzy.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DU8neU_-.js";import"./Dot-Dk2xv7zP.js";import"./Symbols-D_-_WP7E.js";import"./symbol-C9C84BGk.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DhCnMvhR.js";import"./Sector-D4xpD5lz.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
