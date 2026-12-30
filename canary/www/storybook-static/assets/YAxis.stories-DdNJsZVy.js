import{R as t}from"./iframe-Cw3eybZn.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-DZifQSAg.js";import{Y as s}from"./YAxis-Bj91qzSQ.js";import{R as h}from"./zIndexSlice-BqufBBMC.js";import{L as A}from"./LineChart-BDe7bDUg.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-oKSaCM0U.js";import{X as f}from"./XAxis-BM9mfYuA.js";import{L as E}from"./Legend-CJaJ1J51.js";import{L as i}from"./Line-DLll9n0X.js";import{T as v}from"./Tooltip-Dty_7-1H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-eD9d_170.js";import"./get-DkFe6FfX.js";import"./Label-Gi8qd8Vk.js";import"./Text-FYLtAcn7.js";import"./ZIndexLayer-DfdbYqAs.js";import"./index-CcCCrg1D.js";import"./index-CaPxOSck.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-C883Fu3Q.js";import"./redux-toolkit.esm-x5Uhypwh.js";import"./zoomAnimationRegistry-PlOo1snV.js";import"./renderedTicksSlice-BD5zssVB.js";import"./index-BDSK_wQe.js";import"./index-Dq9WxAOQ.js";import"./axisSelectors-CvTRqI8b.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CrMEmYHy.js";import"./tags-1ets24TJ.js";import"./Layer-Dw04Jrgs.js";import"./types-9uaMAelZ.js";import"./getTicks-CTflX2oY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-k9Ug3D7N.js";import"./index-CWK_WZLH.js";import"./fillDefinitions-DPc3l0F2.js";import"./CartesianChart-Dsxb_vDz.js";import"./chartDataContext-CO4wxn87.js";import"./CategoricalChart-CNIdgEch.js";import"./Symbols-B0oPPxr9.js";import"./symbol-CLJ2Wd0A.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BIIQxB4Y.js";import"./step-DzjUA3xx.js";import"./useAnimationId-DVwRepP6.js";import"./dataEntryStyles-Bv2j5Q8v.js";import"./ActivePoints-DXb2Z3pw.js";import"./Dot-ChwgvZNQ.js";import"./activeStyles-CoWeZqrH.js";import"./ErrorBarContext-Bj9eFZXy.js";import"./SetGraphicalItem-B1zXnIAx.js";import"./useIsDotOffScreen-DfkYo9Kz.js";import"./ActiveShapeUtils-B38x4-An.js";import"./useEffectiveDataKey-CbwlG9FR.js";import"./Cross-BEVP1Yic.js";import"./Rectangle-D-9czPkM.js";import"./util-Dxo8gN5i.js";import"./Sector-nHmPVtV1.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Mt as __namedExportsOrder,jt as default};
