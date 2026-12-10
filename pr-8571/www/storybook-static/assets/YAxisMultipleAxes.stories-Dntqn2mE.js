import{R as t}from"./iframe--UuyRERj.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D9Z4KRKb.js";import{R as l}from"./zIndexSlice-B5n7GjQ-.js";import{C as x}from"./ComposedChart-Do3uc3kR.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bet1eq5k.js";import{L as a}from"./Line-DmHUcpWm.js";import{X as c}from"./XAxis-DFbZo59S.js";import{T as g}from"./Tooltip-BHVuiQi3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbucHmTZ.js";import"./get-DkFe6FfX.js";import"./Label-D0d-GNkI.js";import"./Text-CIQ7w_ge.js";import"./ZIndexLayer-D3kvkm1s.js";import"./index-BHU3mp2Z.js";import"./index-D5U73YV_.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CvKBFLic.js";import"./redux-toolkit.esm-BOZ4Wwfx.js";import"./axisSelectors-CtRXKw0L.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bkzglt8X.js";import"./tags-1ets24TJ.js";import"./Layer-BZn3XUZm.js";import"./types-B9590-h_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CoQvOnOx.js";import"./index-CnA5D13D.js";import"./index-C6sD-Z8z.js";import"./RechartsWrapper-D5rdYYeG.js";import"./index-Bh-D7Ol0.js";import"./fillDefinitions-66E_OzaM.js";import"./CartesianChart-DZcyOivp.js";import"./chartDataContext-B73dBLeh.js";import"./CategoricalChart-D0rty2h-.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DC99ItmK.js";import"./Rectangle-DgcV1lp0.js";import"./useAnimationId-DXNvmcM1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C72gh34d.js";import"./tooltipContext-C1aZ-OET.js";import"./ErrorBarContext-CIf-x85_.js";import"./activeStyles-DbNOpgUx.js";import"./SetGraphicalItem-BLJpGRph.js";import"./getZIndexFromUnknown-pKLNu7Lg.js";import"./useEffectiveDataKey-BiW6GRzU.js";import"./getRadiusAndStrokeWidthFromDot-CDoTOIkr.js";import"./Curve-CEROmeTv.js";import"./step-Bit9X0qo.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D80NdqEr.js";import"./Dot-uqYrhB04.js";import"./Symbols-DurbBfCE.js";import"./symbol-VdMZWKfM.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cd15GkXg.js";import"./Sector-BjHNf2L4.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
