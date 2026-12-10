import{R as t}from"./iframe-oNmM-53W.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-C_kGO-tO.js";import{R as l}from"./zIndexSlice-CkBSb8D6.js";import{C as x}from"./ComposedChart-BlAvKu1m.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C0u-caNM.js";import{L as a}from"./Line-BRL_WgcT.js";import{X as c}from"./XAxis-DJeCVvM1.js";import{T as g}from"./Tooltip-BQaK_Ndw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CdOEG0B8.js";import"./get-DkFe6FfX.js";import"./Label-AmC0xs2v.js";import"./Text-o_6iJ_6E.js";import"./ZIndexLayer-FFywd3yM.js";import"./index-DWVT5TUk.js";import"./index-Bbn-fQIE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-COT5qunJ.js";import"./redux-toolkit.esm-DTdDgsXo.js";import"./axisSelectors-DdmP9FAk.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-LGmcbH5M.js";import"./tags-1ets24TJ.js";import"./Layer-Cvu2YcsP.js";import"./types-BZh8jxlK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CJCtjk0y.js";import"./index-JOyJnM2M.js";import"./index-AB-WhSIk.js";import"./RechartsWrapper-CtpKzvWd.js";import"./index-D9euYToe.js";import"./fillDefinitions-BOjeUXRf.js";import"./CartesianChart-B7espF8B.js";import"./chartDataContext-Cb_EyGaI.js";import"./CategoricalChart-DyxC2e_O.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D0Kby7Bt.js";import"./Rectangle-Du9PghVe.js";import"./useAnimationId-CqITdkeR.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CwVgL7fW.js";import"./tooltipContext-BpJ8h6Y7.js";import"./ErrorBarContext-RNpgnVOM.js";import"./activeStyles-dnqImqsE.js";import"./SetGraphicalItem-CyNXu8YZ.js";import"./getZIndexFromUnknown-DXuSpyzq.js";import"./useEffectiveDataKey-Bw-1fs6Q.js";import"./getRadiusAndStrokeWidthFromDot-BA6g2EF3.js";import"./Curve-DhS3xSQF.js";import"./step-DN44I0NL.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C96JVGjF.js";import"./Dot-B9owlaOM.js";import"./Symbols-BqCPxzZC.js";import"./symbol-DAul6ecX.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DanzqbQO.js";import"./Sector-uxF7KvHt.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
