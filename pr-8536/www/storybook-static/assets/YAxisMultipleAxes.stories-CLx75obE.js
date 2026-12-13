import{R as t}from"./iframe-Cb7Mkq8W.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DHDfeuvu.js";import{R as l}from"./zIndexSlice-CSdoaVBT.js";import{C as x}from"./ComposedChart-DYXUiVRz.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CMXSI4KB.js";import{L as a}from"./Line-DdnJ2sG9.js";import{X as c}from"./XAxis-CV7Ry7OF.js";import{T as g}from"./Tooltip-C25aoSJY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQUJPKbh.js";import"./get-DkFe6FfX.js";import"./Label-CfSAUQrN.js";import"./Text-BmZlxIld.js";import"./ZIndexLayer-BngsCIi7.js";import"./index-4ebFy11q.js";import"./index-Df8Cga2D.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Dj3lkON6.js";import"./redux-toolkit.esm-RzOBsbd6.js";import"./axisSelectors-Ca3xpnbC.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BXae1ZIK.js";import"./tags-1ets24TJ.js";import"./Layer-DYmH3SPx.js";import"./types-BI3mHa-Q.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-f4t3V7lb.js";import"./index-Dl2r2U76.js";import"./index-CzXc9h0Q.js";import"./RechartsWrapper-BNJd9SbC.js";import"./index-CqVTJMMM.js";import"./fillDefinitions-0_wYJQ-t.js";import"./CartesianChart-Dyz63vFW.js";import"./chartDataContext-BpP08VEj.js";import"./CategoricalChart-MzBhXYoN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-2SxaZEI8.js";import"./Rectangle-BwNxBQVP.js";import"./useAnimationId-BYlZf0Xd.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CIXaYPh1.js";import"./tooltipContext-DsoFzgB2.js";import"./ErrorBarContext-BgRI_nYC.js";import"./activeStyles-m3BkcTfe.js";import"./SetGraphicalItem-DbB9wu3p.js";import"./getZIndexFromUnknown-BFkjSUJg.js";import"./useEffectiveDataKey-BeRiDmfQ.js";import"./getRadiusAndStrokeWidthFromDot-DwOJxR9r.js";import"./Curve-DD9n-VC_.js";import"./step-Vzv9zZsc.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DruKoVrz.js";import"./Dot-D_TaEbXM.js";import"./Symbols-q9xsgStS.js";import"./symbol-d2D90S5G.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BFhSKikE.js";import"./Sector-CjZ8Sxmt.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
