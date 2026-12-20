import{R as t}from"./iframe-_oN8qlaB.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CpMl2luH.js";import{R as l}from"./zIndexSlice-LAgLZdiR.js";import{C as x}from"./ComposedChart-Cap1zUfG.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CHbqsVD-.js";import{L as a}from"./Line-7IC-1-RK.js";import{X as c}from"./XAxis-ChzXB6tm.js";import{T as g}from"./Tooltip-tH_D71fW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DocPyE7Q.js";import"./get-DkFe6FfX.js";import"./Label-BVTTU7QA.js";import"./Text-CakVWRzC.js";import"./ZIndexLayer-CY1z7_7O.js";import"./index-b23Wh1EV.js";import"./index-0gpxMmIP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BPAvvJzR.js";import"./redux-toolkit.esm-CwZe3eP1.js";import"./axisSelectors-CLEpDDXY.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DyB1Prdt.js";import"./tags-1ets24TJ.js";import"./Layer-CIBOJv0k.js";import"./types-DFuaj5TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B3Zxu1sT.js";import"./index-Cr7xkzwZ.js";import"./index-CW_ENX0d.js";import"./RechartsWrapper-DT2oHoSx.js";import"./index-BVSr5jNx.js";import"./fillDefinitions-DkeiImhb.js";import"./CartesianChart-CJOENLQc.js";import"./chartDataContext-HwIfxLnI.js";import"./CategoricalChart-BT2t0eFf.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DgLzIJCz.js";import"./Rectangle-D2Pq2-2S.js";import"./useAnimationId-DjQ-Y_M9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DarHKRA6.js";import"./tooltipContext-DtgSkDMw.js";import"./ErrorBarContext-KHQ1W4ZS.js";import"./activeStyles-BSYtPPK3.js";import"./SetGraphicalItem-CGbnwWOp.js";import"./getZIndexFromUnknown-Cl6IBZul.js";import"./useEffectiveDataKey-G-UwKv1Q.js";import"./getMaxDotSize-CeDcLJgh.js";import"./Curve-BhaN-skt.js";import"./step-DH6x52OP.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BIYLXNHh.js";import"./Dot-BPdSwiz_.js";import"./Symbols-Bvjy6RRl.js";import"./symbol-JpOCX-wa.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DcmRXdab.js";import"./Sector-B0lS38Il.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
