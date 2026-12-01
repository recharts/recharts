import{R as t}from"./iframe-CRrtfLb2.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-BuPeFTcG.js";import{R as h}from"./zIndexSlice-DTennfb0.js";import{L as A}from"./LineChart-nx_3nwG7.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-2p0l8dr8.js";import{X as f}from"./XAxis-C2XqqMvF.js";import{L as E}from"./Legend-BYe7gS-9.js";import{L as i}from"./Line-DDjtoMhi.js";import{T as v}from"./Tooltip-x2kI0JaU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZliy3Eh.js";import"./get-CjriyByo.js";import"./Label-D_JyEHev.js";import"./Text-B9Feafql.js";import"./ZIndexLayer-CzeZzYU2.js";import"./index-BWgMsIID.js";import"./index-B86t54Lb.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-T7pm0ai7.js";import"./redux-toolkit.esm-CBmRjKgy.js";import"./axisSelectors-BbN-aiTN.js";import"./diverging-BJ9xiaff.js";import"./CartesianAxis-BWyYVp5_.js";import"./Layer-DX22OSDY.js";import"./types-LHbqd5Q6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BI2r8plP.js";import"./index-BXaRdbp6.js";import"./index-B2xiNQZx.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BkrK1w_b.js";import"./index-CEtFUDdL.js";import"./fillDefinitions-B31WjzfM.js";import"./CartesianChart-Dr5R05_5.js";import"./chartDataContext-DBrzHQCk.js";import"./CategoricalChart-AheZGmKc.js";import"./Symbols-D74qAl5E.js";import"./symbol-CJ0F7eu2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C0mbc2iN.js";import"./uniqBy-DEWK_Qep.js";import"./iteratee-ysgXis6-.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-C1CdNQ9M.js";import"./Curve-CZ443dfh.js";import"./step-QK9Rgwb-.js";import"./dataEntryStyles-Dq-wLSxL.js";import"./ActivePoints-CCRJ746F.js";import"./Dot-Cg0HXY4S.js";import"./activeStyles-yGRqoWaX.js";import"./useAnimationId-sW8ssOqG.js";import"./ErrorBarContext-ye2If_3x.js";import"./SetGraphicalItem-DTO0B6c9.js";import"./ActiveShapeUtils-D6PZYCSO.js";import"./useEffectiveDataKey-CnDZGNm2.js";import"./Cross-CEOplaVK.js";import"./Rectangle-CfZiWsmZ.js";import"./util-Dxo8gN5i.js";import"./Sector-fLzV7hI9.js";const Ot={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},jt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,jt as __namedExportsOrder,Ot as default};
